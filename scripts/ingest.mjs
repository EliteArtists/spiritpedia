// Content ingestion: one healer (new or existing) and their videos, books,
// offerings and free resources, from a plan file into Supabase (README §18).
//
//   node scripts/ingest.mjs docs/content-audits/<healer-slug>.json --env dev           # images + check
//   node scripts/ingest.mjs docs/content-audits/<healer-slug>.json --env dev --insert  # the same, then insert
//
// Every run finds the images (in parallel, 30 s per item) and writes them
// back into the plan, so the plan is the record of what went in. It applies
// the default decisions (below), prints them, and prints the short list of
// what it couldn't solve; only that list needs a person.
//
// dev reads web/.env.development.local, live reads web/.env.local. Keys are
// read, never printed. Nothing is inserted while anything is unsolved. An
// insert writes <plan>.<env>.inserted.json with every new row's id, row by
// row, which is what a rollback deletes.

import fs from 'node:fs';
import path from 'node:path';
import { UA, timed, decode, probeImage, pageImage, amazonCover, publisherLogo } from './lib/images.mjs';
import { healthHits } from './lib/health.mjs';
import { claimedLine, claimedListings, lockedLine, lockedListings } from './lib/locks.mjs';
import { ownerRemovals } from './lib/removals.mjs';
import { doNotContact, doNotRevive, normaliseEmail, reviveLine, reviveMatch } from './lib/neverAgain.mjs';

const PROJECTS = { dev: 'khtpbnofcavoerorajni', live: 'uzmvcgewxgvnybdhvsyx' };
const ENV_FILES = { dev: 'web/.env.development.local', live: 'web/.env.local' };
const MAX_SUBJECTS = 3;
// When an item has more than 3 subjects, the broadest go first.
const BROADEST = ['spirituality', 'consciousness', 'spiritual-awakening', 'mindfulness', 'self-healing',
  'manifestation', 'life-coaching', 'meditation', 'energy-medicine', 'ancient-wisdom', 'mysticism'];
const PRODUCT_TYPES = ['course', 'retreat', 'download', 'membership'];
const RESOURCE_TYPES = ['practice', 'download', 'meditation', 'workshop', 'mini_course'];
const TIERS = ['superhero', 'luminary', 'local_hero', 'ascended_master'];
const ENTITY_TYPES = ['individual', 'channel', 'app', 'organisation', 'school'];
const HUB_ROLES = ['founder', 'instructor'];
const HUB_TYPES = ['school', 'organisation'];
const AVAILABILITY = {
  worldwide: 'Worldwide (Famous Names)',
  local: 'Local Only (In-Person)',
  local_online: 'Local & Online Sessions',
};

const args = process.argv.slice(2);
const planPath = args.find((a) => a.endsWith('.json'));
const envName = args[args.indexOf('--env') + 1];
const doInsert = args.includes('--insert');
const doRollback = args.includes('--rollback');
if (!planPath || !PROJECTS[envName]) {
  console.error('Usage: node scripts/ingest.mjs <plan.json> --env dev|live [--insert | --rollback] [--verbose]');
  process.exit(1);
}

const env = Object.fromEntries(
  fs.readFileSync(ENV_FILES[envName], 'utf8').split('\n')
    .filter((l) => /^[A-Z_]+=/.test(l))
    .map((l) => { const i = l.indexOf('='); return [l.slice(0, i), l.slice(i + 1).trim().replace(/^["']|["']$/g, '')]; }),
);
const BASE = env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = env.SUPABASE_SERVICE_ROLE_KEY;
if (!BASE?.includes(PROJECTS[envName]) || !KEY) {
  console.error(`${ENV_FILES[envName]} does not point at the ${envName} project, or has no service key.`);
  process.exit(1);
}
const headers = { apikey: KEY, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' };

// ── Database ─────────────────────────────────────────────────────────────
async function get(p) {
  const r = await fetch(`${BASE}/rest/v1/${p}`, { headers: { ...headers, Range: '0-9999' } });
  if (!r.ok) throw new Error(`GET ${p.split('?')[0]}: ${r.status} ${await r.text()}`);
  return r.json();
}
// Migration 0048 (owner, 11 Nov 2026): whose inbox a contact email is
// (contact_recipient_type on healers and publishers) and a publisher's
// contact_email_source. Written only when the database has the columns; a
// plan's values are kept in the plan either way.
const RECIPIENT_TYPES = ['business', 'organisation', 'personal_business', 'personal', 'unknown'];
let has0048Cache = null;
async function has0048() {
  if (has0048Cache === null) {
    const r = await fetch(`${BASE}/rest/v1/publishers?select=contact_recipient_type,contact_email_source&limit=1`, { headers });
    has0048Cache = r.ok;
  }
  return has0048Cache;
}
async function insert(table, row) {
  const post = (body) => fetch(`${BASE}/rest/v1/${table}`, {
    method: 'POST', headers: { ...headers, Prefer: 'return=representation' }, body: JSON.stringify(body),
  });
  let r = await post(row);
  // Dev's id sequences lag behind the ids copied in with its data, so a
  // bigint id can collide. Then take the next id after the highest.
  if (r.status === 409) {
    const text = await r.text();
    if (!/_pkey/.test(text)) throw new Error(`INSERT ${table} "${row.title || row.name}": 409 ${text}`);
    const [top] = await get(`${table}?select=id&order=id.desc&limit=1`);
    r = await post({ ...row, id: Number(top.id) + 1 });
  }
  if (!r.ok) throw new Error(`INSERT ${table} "${row.title || row.name}": ${r.status} ${await r.text()}`);
  return (await r.json())[0];
}

// The same slug rules as Admin → Ingestion (ContentIngestion.jsx), with
// accents folded first ("día" → "dia", not "da") and dashes and slashes
// turned into hyphens ("1–6" → "1-6", not "16").
function slugify(v) {
  return (v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\u2010-\u2015\/]/g, '-').toLowerCase().trim().replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s_]+/g, '-').replace(/-+/g, '-').replace(/^-+|-+$/g, '');
}
const takenSlugs = {};
async function uniqueSlug(table, title) {
  const base = slugify(title) || table;
  if (!takenSlugs[table]) takenSlugs[table] = new Set();
  const rows = await get(`${table}?select=slug&or=(slug.eq.${encodeURIComponent(base)},slug.like.${encodeURIComponent(base)}-*)`);
  const taken = new Set([...rows.map((r) => r.slug), ...takenSlugs[table]]);
  let s = base;
  for (let n = 2; taken.has(s); n += 1) s = `${base}-${n}`;
  takenSlugs[table].add(s);
  return s;
}

const youtubeId = (u) => (u || '').match(/(?:v=|youtu\.be\/|\/embed\/|\/shorts\/|\/live\/)([A-Za-z0-9_-]{11})/)?.[1] || null;
const asinOf = (u) => (u || '').match(/(?:\/dp\/|\/gp\/product\/|\/product\/|\/ASIN\/)([A-Z0-9]{10})/i)?.[1]?.toUpperCase() || null;
const normTitle = (t) => (t || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const shortTitle = (t) => normTitle((t || '').split(/[:(]/)[0]);

// Images: found and tested in scripts/lib/images.mjs.

// ── Rollback: delete exactly what the log says this plan inserted ────────
if (doRollback) {
  const logPath = planPath.replace(/\.json$/, `.${envName}.inserted.json`);
  const log = JSON.parse(fs.readFileSync(logPath, 'utf8'));
  for (const row of log.rows) {
    // Logs written before 0030 name the table by its old name.
    const table = row.table === 'school_teachers' ? 'hub_teachers' : row.table;
    const r = await fetch(`${BASE}/rest/v1/${table}?id=eq.${row.id}`, { method: 'DELETE', headers });
    if (!r.ok) throw new Error(`DELETE ${table} ${row.id}: ${r.status} ${await r.text()}`);
  }
  for (const c of log.co_author_updates || []) {
    const r = await fetch(`${BASE}/rest/v1/books?id=eq.${c.id}`, { method: 'PATCH', headers, body: JSON.stringify({ co_healer_slugs: c.before }) });
    if (!r.ok) throw new Error(`RESTORE book co-authors ${c.id}: ${r.status} ${await r.text()}`);
  }
  if (log.healer_update) {
    const r = await fetch(`${BASE}/rest/v1/healers?id=eq.${log.healer_update.id}`, { method: 'PATCH', headers, body: JSON.stringify(log.healer_update.before) });
    if (!r.ok) throw new Error(`RESTORE healer: ${r.status} ${await r.text()}`);
  }
  if (log.publisher) {
    const r = await fetch(`${BASE}/rest/v1/publishers?id=eq.${log.publisher.id}`, { method: 'DELETE', headers });
    if (!r.ok) throw new Error(`DELETE publisher ${log.publisher.id}: ${r.status} ${await r.text()}`);
  }
  if (log.healer) {
    const r = await fetch(`${BASE}/rest/v1/healers?id=eq.${log.healer.id}`, { method: 'DELETE', headers });
    if (!r.ok) throw new Error(`DELETE healer ${log.healer.id}: ${r.status} ${await r.text()}`);
  }
  fs.renameSync(logPath, logPath.replace(/\.json$/, `.rolled-back-${Date.now()}.json`));
  console.log(`Rolled back ${log.rows.length} rows${log.healer ? ' and the healer' : ''}${log.publisher ? ' and the publisher' : ''} on ${envName}.`);
  process.exit(0);
}

// ── Plan ─────────────────────────────────────────────────────────────────
const plan = JSON.parse(fs.readFileSync(planPath, 'utf8'));
const problems = []; // the script can't decide these: stop
const unsolved = []; // couldn't solve: find it, or set the image to null for none
const decisions = []; // defaults the script applied
const notes = [];
const say = (m) => console.log(m);
const label = (kind, item) => `${kind} "${item.title || item.name}"`;

const subjects = new Set((await get('subjects?select=slug')).map((s) => s.slug));
// What owners removed: never added back, by tidied link or by title on the
// same listing (scripts/lib/removals.mjs).
const removedBy = await ownerRemovals(get);
// Claimed listings and publishers (owner, 30 Nov 2026): their owner manages
// them, so nothing is added to them.
const claimed = await claimedListings(get);

function fixSubjects(kind, item) {
  item.subjects = [...new Set((item.subjects || []).map((s) => s.trim().toLowerCase()))];
  for (const s of item.subjects) if (!subjects.has(s)) problems.push(`${label(kind, item)}: subject "${s}" doesn't exist`);
  if (item.subjects.length === 0) problems.push(`${label(kind, item)}: no subjects`);
  while (item.subjects.length > MAX_SUBJECTS) {
    const drop = BROADEST.find((b) => item.subjects.includes(b)) || item.subjects[item.subjects.length - 1];
    item.subjects = item.subjects.filter((s) => s !== drop);
    decisions.push(`${label(kind, item)}: dropped ${drop} (more than ${MAX_SUBJECTS} subjects)`);
  }
}

// ── A publishing house (README §18.5): its own plan, no healer ────────────
// { "publisher": { "slug", "name", "description", "website_url", "logo_url",
//   "founded_year", "tier", "subjects", "contact_email",
//   "contact_email_source", "contact_recipient_type" (0048),
//   "authors": [{ "name", "healer_slug" | null, "note" }] } }
// Creates the publisher (or uses the existing one with that slug), finds its
// logo, links every author who has a healer_slug that exists, and lists the
// authors who aren't on Spiritpedia yet.
if (plan.publisher) {
  const pub = plan.publisher;
  const [existingPub] = await get(`publishers?select=*&slug=eq.${encodeURIComponent(pub.slug)}`);
  if (claimed.publishers.has(pub.slug)) problems.push(claimedLine(pub.slug));
  pub.subjects = [...new Set((pub.subjects || []).map((x) => x.trim().toLowerCase()))];
  for (const x of pub.subjects) if (!subjects.has(x)) problems.push(`publisher subject "${x}" doesn't exist`);
  if (!['superhero', 'luminary', 'local_hero'].includes(pub.tier)) problems.push(`publisher tier "${pub.tier}" isn't superhero, luminary or local_hero`);
  // Every published email with its page, a publisher's too (README §18.4).
  if (pub.contact_email && !/^https?:\/\//.test(pub.contact_email_source || '')) problems.push('publisher contact_email: add contact_email_source (the page that publishes it)');
  if (pub.contact_recipient_type && !RECIPIENT_TYPES.includes(pub.contact_recipient_type)) problems.push(`publisher contact_recipient_type "${pub.contact_recipient_type}" isn't one of ${RECIPIENT_TYPES.join(', ')}`);
  if (!existingPub) {
    const [byName] = await get(`publishers?select=slug&name=ilike.${encodeURIComponent(pub.name)}`);
    if (byName) problems.push(`a publisher named "${pub.name}" already exists as ${byName.slug}`);
  }
  if (!plan.images_final) {
    if (!(pub.logo_url && (await probeImage(pub.logo_url, { minPx: 150 })).ok)) {
      const found = pub.website_url && await publisherLogo(pub.website_url);
      if (found) { pub.logo_url = found; decisions.push(`publisher logo: ${found}`); }
      else unsolved.push(`publisher "${pub.name}": no logo on ${pub.website_url}`);
    }
  }
  const links = [];
  const missing = [];
  for (const a of pub.authors || []) {
    const [h] = a.healer_slug ? await get(`healers?select=id,healer_slug&healer_slug=eq.${encodeURIComponent(a.healer_slug)}`) : [];
    if (h && claimed.healers.has(h.healer_slug)) say(`  Not linked, claimed by its owner: ${h.healer_slug}`);
    else if (h) links.push({ ...a, id: h.id });
    else missing.push(a);
  }
  const already = existingPub ? new Set((await get(`publisher_healers?select=healer_id&publisher_id=eq.${existingPub.id}`)).map((r) => r.healer_id)) : new Set();
  const toLink = links.filter((a) => !already.has(a.id));
  fs.writeFileSync(planPath, `${JSON.stringify(plan, null, 2)}\n`);
  say(`Publisher: ${pub.name} (${existingPub ? 'exists' : `new, suggested ${pub.tier}`})`);
  say(`Authors on Spiritpedia to link: ${toLink.length}${links.length > toLink.length ? ` (${links.length - toLink.length} already linked)` : ''}`);
  if (missing.length) { say(`Authors not on Spiritpedia yet (${missing.length}):`); missing.forEach((a) => say(`  - ${a.name}${a.note ? ` — ${a.note}` : ''}`)); }
  if (decisions.length) { say('Decided by default:'); decisions.forEach((d) => say(`  - ${d}`)); }
  if (unsolved.length) { say('UNSOLVED:'); unsolved.forEach((u) => say(`  - ${u}`)); }
  if (problems.length) { say('PROBLEMS:'); problems.forEach((x) => say(`  - ${x}`)); }
  if (!doInsert) process.exit(problems.length || unsolved.length ? 2 : 0);
  if (problems.length || unsolved.length) { say('Nothing inserted.'); process.exit(2); }
  const logPath = planPath.replace(/\.json$/, `.${envName}.inserted.json`);
  const log = fs.existsSync(logPath) ? JSON.parse(fs.readFileSync(logPath, 'utf8')) : { env: envName, publisher: null, rows: [] };
  let row = existingPub;
  if (!row) {
    row = await insert('publishers', {
      name: pub.name, slug: pub.slug, description: pub.description || null, website_url: pub.website_url || null,
      logo_url: pub.logo_url || null, founded_year: pub.founded_year || null, subject_slugs: pub.subjects,
      tier: pub.tier, contact_email: pub.contact_email || null,
      ...(await has0048()
        ? {
            contact_email_source: pub.contact_email ? pub.contact_email_source || null : null,
            contact_recipient_type: pub.contact_email ? pub.contact_recipient_type || null : null,
          }
        : {}),
    });
    if (pub.contact_email && !(await has0048())) say('  (migration 0048 not run: the email source and recipient type were not written)');
    log.publisher = { id: row.id, slug: pub.slug };
  }
  for (const a of toLink) {
    const r = await insert('publisher_healers', { publisher_id: row.id, healer_id: a.id });
    log.rows.push({ table: 'publisher_healers', id: r.id, healer_slug: a.healer_slug });
  }
  log.at = new Date().toISOString();
  fs.writeFileSync(logPath, `${JSON.stringify(log, null, 2)}\n`);
  plan.images_final = true;
  fs.writeFileSync(planPath, `${JSON.stringify(plan, null, 2)}\n`);
  say(`${existingPub ? 'Publisher existed' : 'Publisher created'}; ${toLink.length} authors linked. Log: ${path.relative(process.cwd(), logPath)}`);
  process.exit(0);
}

// ── The healer ───────────────────────────────────────────────────────────
const slug = plan.healer?.healer_slug;
let [healer] = await get(`healers?select=*&healer_slug=eq.${encodeURIComponent(slug)}`);
// Locked at the owner's request (migration 0053): nothing goes in, not even
// a profile update. The database refuses the items anyway.
const locks = await lockedListings(get);
if (locks.has(slug)) problems.push(lockedLine(slug, locks.get(slug)));
if (claimed.healers.has(slug)) problems.push(claimedLine(slug));
const create = !healer ? plan.healer.create : null;
if (!healer && !create) problems.push(`healer "${slug}" doesn't exist and the plan doesn't create it`);
// Never again (migration 0055): a listing removed at the owner's request
// isn't created again, and a do-not-contact address isn't written to any
// listing. The database refuses both anyway; this says why first.
if (create) {
  const revived = reviveMatch(await doNotRevive(get), { slug, name: create.name, website: create.website_url });
  if (revived) problems.push(reviveLine(revived));
}
const planEmail = normaliseEmail(create?.contact_email || plan.healer?.update?.contact_email);
if (planEmail && (await doNotContact(get)).has(planEmail)) {
  problems.push(`${planEmail} is do not contact (Admin → Outreach → Never again): leave it out of the plan`);
}
if (create) {
  fixSubjects('healer', create);
  create.entity_type ||= 'individual';
  if (!TIERS.includes(create.tier)) problems.push(`healer tier "${create.tier}" isn't one of ${TIERS.join(', ')}`);
  if (!ENTITY_TYPES.includes(create.entity_type)) problems.push(`healer type "${create.entity_type}" isn't one of ${ENTITY_TYPES.join(', ')}`);
  const recipientType = create.contact_recipient_type ?? plan.sprint?.contact_recipient_type;
  if (recipientType && !RECIPIENT_TYPES.includes(recipientType)) problems.push(`contact_recipient_type "${recipientType}" isn't one of ${RECIPIENT_TYPES.join(', ')}`);
  if (create.tier === 'ascended_master' && create.entity_type !== 'individual') problems.push('an Ascended Master must be a person (entity_type individual)');
  if (create.tier === 'ascended_master' && !create.death_year) problems.push('an Ascended Master needs death_year (and birth_year if known)');
  if (create.tier !== 'ascended_master' && (create.birth_year || create.death_year)) problems.push('birth_year/death_year are only for Ascended Masters');
  const [byName] = await get(`healers?select=healer_slug&name=ilike.${encodeURIComponent(create.name)}`);
  if (byName) problems.push(`a healer named "${create.name}" already exists as ${byName.healer_slug}`);
}
const UPDATABLE = ['bio', 'image_urls', 'subject_slugs', 'booking_url', 'website_url', 'youtube_url', 'instagram_url',
  'facebook_url', 'twitter_url', 'tiktok_url', 'contact_email', 'birth_year', 'death_year', 'tier', 'entity_type', 'founded_year',
  'city', 'country'];
for (const k of Object.keys(plan.healer?.update || {})) if (!UPDATABLE.includes(k)) problems.push(`healer update: "${k}" can't be changed here`);

// The base (owner, 3 Nov 2026): every living person, school and organisation
// gets the city and country they publish as their base, whatever their
// availability, so Near You can find them. City level only, with the page
// that says so; or `no_public_base` saying why there's none.
const where = create || plan.healer?.update || {};
const needsBase = create && create.tier !== 'ascended_master' && ['individual', 'school', 'organisation'].includes(create.entity_type);
const givesBase = 'city' in where || 'country' in where;
if (givesBase && where.country && !plan.healer.location_source) problems.push('base location: add location_source (the page that publishes the city and country)');
if (givesBase && /\d/.test(where.city || '')) problems.push(`base location: "${where.city}" looks like an address; city level only`);
if (needsBase && !create.country && !plan.healer.no_public_base) problems.push('base location: no country. Record the published base (city, country, location_source) or set no_public_base with why');
if (givesBase && where.city && where.country) {
  const r = await fetch(`${BASE}/rest/v1/rpc/resolve_place`, { method: 'POST', headers, body: JSON.stringify({ p_city: where.city, p_country: where.country }) });
  const placeId = r.ok ? await r.json() : null;
  if (!placeId) notes.push(`"${where.city}, ${where.country}" isn't a town in places (under 5,000 people, or another spelling): add a place alias so Near You finds them (README §18.4)`);
}
say(`Healer: ${healer ? `${healer.name} (id ${healer.id}, ${healer.tier})` : `${slug}: new, ${create?.name}, suggested ${create?.tier} / ${create?.entity_type}`}`);

// ── Images, all in parallel ──────────────────────────────────────────────
// After the first insert the plan's images are frozen (images_final), so
// live gets exactly what was checked on dev.
const jobs = [];
const frozen = plan.images_final === true;
// A new healer's photo: their YouTube channel's picture (nearly always their
// face), else their site's share image.
let healerPhoto = null;
const healerJob = (async () => {
  if (frozen) {
    healerPhoto = (plan.healer.update?.image_urls || create?.image_urls || healer?.image_urls || [])[0] || null;
    return;
  }
  if (!create) {
    // An existing healer: drop photos that are certainly unusable (a Google
    // thumbnail, a 404 or 410, not an image, too small); find one if none is
    // left. A photo we can't check (robots.txt, an off-limits host, a refusal
    // or no answer) stays: visitors' browsers load it (owner, 12 Nov 2026,
    // the audit's can't-tell rule; a top-up plan once dropped 73 such lists).
    const current = healer?.image_urls || [];
    const good = [];
    const dead = (p) => /^(Google thumbnail|HTTP 404|HTTP 410|not an image|too small)/.test(p.why || '');
    for (const u of current) { const p = await probeImage(u); if (p.ok || !dead(p)) good.push(u); }
    if (good.length === 0) {
      const found = (healer?.youtube_url && await pageImage(healer.youtube_url, { shareOnly: true }))
        || (healer?.website_url && await pageImage(healer.website_url, { shareOnly: true }));
      if (found) good.push(found);
    }
    if (good.length && good.join() !== current.join()) {
      plan.healer.update = { ...(plan.healer.update || {}), image_urls: good };
      decisions.push(`healer photos: removed ${current.length - good.filter((u) => current.includes(u)).length} unusable, ${good.length} kept`);
    }
    if (!good.length) unsolved.push(`healer "${healer?.name}": no usable profile photo`);
    healerPhoto = good[0] || null;
    return;
  }
  const kept = [];
  // sprint.small_photo_ok: the owner has accepted a photo under 300 px for this
  // listing (Decorah Zen Center, 16 Nov 2026); 150 px is still the floor.
  const minPx = plan.sprint?.small_photo_ok ? 150 : undefined;
  for (const u of create.image_urls || []) if ((await probeImage(u, minPx ? { minPx } : undefined)).ok) kept.push(u);
  if (kept.length === 0) {
    const found = (create.youtube_url && await pageImage(create.youtube_url, { shareOnly: true }))
      || (create.website_url && await pageImage(create.website_url, { shareOnly: true }));
    if (found) { kept.push(found); decisions.push(`healer photo: ${found}`); }
  }
  // With nothing usable the plan keeps its own list (the insert stops on the
  // unsolved photo anyway), so a failed check never erases the helper's photos.
  if (kept.length) create.image_urls = kept.slice(0, 3);
  healerPhoto = kept[0] || null;
  if (kept.length === 0) unsolved.push(`healer "${create.name}": no profile photo on their YouTube channel or site`);
})();
jobs.push(healerJob);
// Videos: still on YouTube (oEmbed), with their channel and, when the plan
// has none, their title.
for (const v of plan.videos || []) {
  if (frozen) continue;
  jobs.push((async () => {
    const id = youtubeId(v.url);
    if (!id) return; // reported below
    try {
      const r = await fetch(`https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=${id}`, { signal: timed() });
      if (r.status === 404 || r.status === 401 || r.status === 403) { v.skip = 'unavailable on YouTube'; return; }
      if (!r.ok) return;
      const j = await r.json();
      v.channel = j.author_name;
      if (!v.title) v.title = j.title;
    } catch { /* unknown: leave it in */ }
  })());
}

// Is the ASIN a real book? Amazon's pages can't be checked (their robots.txt
// disallows Claude's agents, 3 Nov 2026), so an ISBN-10 ASIN is checked on
// Open Library instead; a Kindle ASIN (B0…) can't be checked and is listed.
// The store is amazon.com unless the plan says otherwise.
// Open Library served our agents a human-verification page on 4 Nov 2026, so
// it is blocked for us (blocked means skip): no calls to openlibrary.org or
// covers.openlibrary.org until that's lifted. Set this back to false then.
const OPEN_LIBRARY_BLOCKED = true;
async function openLibraryHas(isbn) {
  if (OPEN_LIBRARY_BLOCKED) return 0;
  try {
    const r = await fetch(`https://openlibrary.org/isbn/${isbn}.json`, { headers: { 'User-Agent': UA }, signal: timed() });
    return r.status;
  } catch { return 0; }
}
for (const b of plan.books || []) {
  b.asin = (b.asin || asinOf(b.amazon_url) || '').toUpperCase();
  if (!frozen && /^[A-Z0-9]{10}$/.test(b.asin) && !b.store) {
    jobs.push((async () => {
      b.store = 'amazon.com';
      if (!/^\d{9}[\dX]$/.test(b.asin)) { decisions.push(`${label('book', b)}: Kindle ASIN ${b.asin} not checked (Amazon blocks our agents); check the link`); return; }
      const status = await openLibraryHas(b.asin);
      if (status === 404) unsolved.push(`${label('book', b)}: ISBN ${b.asin} isn't on Open Library; check it, or set "store" to keep it`);
      else if (status !== 200) decisions.push(`${label('book', b)}: Open Library didn't answer for ISBN ${b.asin}; check the link`);
    })());
  }
  jobs.push((async () => {
    if (frozen || !/^[A-Z0-9]{10}$/.test(b.asin)) return; // reported below
    const built = await amazonCover(b.asin);
    if (built) { b.cover = built; return; }
    if (b.cover && !/\/images\/G\//.test(b.cover) && (await probeImage(b.cover)).ok) return;
    // An ISBN-10 ASIN: Open Library's cover for that ISBN (404 when none).
    if (!OPEN_LIBRARY_BLOCKED && /^\d{9}[\dX]$/.test(b.asin)) {
      const ol = `https://covers.openlibrary.org/b/isbn/${b.asin}-L.jpg?default=false`;
      if ((await probeImage(ol)).ok) { b.cover = ol; decisions.push(`${label('book', b)}: cover from Open Library (none on Amazon)`); return; }
    }
    // No search by title: openlibrary.org/search is disallowed by its robots.txt.
    if (b.cover !== null) unsolved.push(`${label('book', b)}: no cover found (ASIN ${b.asin})`);
  })());
}
// Offerings and free resources: the page's share image, else its first large
// image, else the audit's own if usable, else (as defaults) the cover of a
// book in the plan that the title names, else the healer's photo.
const bookCovers = () => (plan.books || []).filter((b) => b.cover)
  .map((b) => ({ stem: normTitle(b.title.split(/[:(]/)[0]), cover: b.cover }))
  .sort((a, b) => b.stem.length - a.stem.length);
const offeringJobs = [];
for (const [kind, list] of [['offering', plan.courses || []], ['free resource', plan.free_resources || []]]) {
  for (const item of list) {
    offeringJobs.push((async () => {
      if (frozen || item.image === null) return; // frozen, or deliberately none
      const fromPage = (await pageImage(item.url)) || (item.page && await pageImage(item.page));
      if (fromPage) { item.image = fromPage; return; }
      if (item.image && (await probeImage(item.image)).ok) return;
      return () => { // after the book covers and the healer's photo are known
        const book = bookCovers().find((b) => b.stem.length > 6 && normTitle(item.title).includes(b.stem));
        if (book) { item.image = book.cover; decisions.push(`${label(kind, item)}: no image on its page, used the book's cover`); return; }
        if (healerPhoto) { item.image = healerPhoto; decisions.push(`${label(kind, item)}: no image on its page, used the healer's photo`); return; }
        unsolved.push(`${label(kind, item)}: no image on ${item.url}`);
      };
    })());
  }
}
const started = Date.now();
await Promise.all(jobs);
for (const fallback of await Promise.all(offeringJobs)) if (fallback) fallback();
say(`Images: ${jobs.length + offeringJobs.length} items in ${Math.round((Date.now() - started) / 1000)} s`);

// ── Check every item ─────────────────────────────────────────────────────
const existing = healer ? {
  books: await get(`books?select=title&healer_slug=eq.${slug}`),
  courses: await get(`courses?select=title&healer_id=eq.${healer.id}`),
} : { books: [], courses: [] };
const queue = [];

for (const v of plan.videos || []) {
  if (v.skip) { decisions.push(`${label('video', v)}: left out, ${v.skip}`); continue; }
  fixSubjects('video', v);
  const id = youtubeId(v.url);
  if (!id) { problems.push(`${label('video', v)}: no YouTube id in ${v.url}`); continue; }
  const platform_url = `https://www.youtube.com/watch?v=${id}`;
  const dupes = await get(`videos?select=id,healer_slug&platform_url=like.*${id}*`);
  if (dupes.length) { notes.push(`skip ${label('video', v)}: already in (id ${dupes[0].id}, ${dupes[0].healer_slug})`); continue; }
  const videoRemoved = removedBy(slug, { url: platform_url, title: v.title });
  if (videoRemoved) { notes.push(`skip ${label('video', v)}: ${videoRemoved}`); continue; }
  queue.push({ table: 'videos', title: v.slug || v.title, row: { title: v.title, platform_url, healer_slug: slug, subject_slugs: v.subjects } });
}

for (const b of plan.books || []) {
  fixSubjects('book', b);
  if (!/^[A-Z0-9]{10}$/.test(b.asin)) { unsolved.push(`${label('book', b)}: no ASIN`); continue; }
  const amazon_url = `https://www.${b.store || 'amazon.com'}/dp/${b.asin}`;
  const byAsin = await get(`books?select=id&amazon_url=ilike.*${b.asin}*`);
  if (byAsin.length) { notes.push(`skip ${label('book', b)}: ASIN ${b.asin} already in (id ${byAsin[0].id})`); continue; }
  const sameTitle = existing.books.find((x) => shortTitle(x.title) === shortTitle(b.title));
  if (sameTitle) { notes.push(`skip ${label('book', b)}: another edition is already in ("${sameTitle.title}")`); continue; }
  const bookRemoved = removedBy(slug, { url: amazon_url, title: b.title });
  if (bookRemoved) { notes.push(`skip ${label('book', b)}: ${bookRemoved}`); continue; }
  const stem = b.title.split(/[:(]/)[0].trim().replace(/[*,()]/g, '');
  // Same main title (before any colon or bracket), not just the same first words ("Mind" vs "Mindful Maternity").
  const elsewhere = (await get(`books?select=id,healer_slug,title&title=ilike.${encodeURIComponent(stem)}*`))
    .filter((x) => x.title.split(/[:(]/)[0].trim().replace(/[*,()]/g, '').toLowerCase() === stem.toLowerCase());
  if (elsewhere.length) notes.push(`${label('book', b)}: a book with this title is already in under ${elsewhere[0].healer_slug || 'no healer'} (id ${elsewhere[0].id}); added anyway`);
  const row = {
    title: b.title, amazon_url, author: b.author || null, mock_cover_url: b.cover || null,
    goodreads_url: b.goodreads_url || null, worldofbooks_url: b.worldofbooks_url || null,
    description: b.description || null, healer_slug: slug, subject_slugs: b.subjects,
  };
  // Co-authors (migration 0027): other healers' slugs; each must exist.
  const coAuthors = (b.co_authors || []).filter((x) => x !== slug);
  for (const x of coAuthors) {
    if (!(await get(`healers?select=id&healer_slug=eq.${encodeURIComponent(x)}`)).length) problems.push(`${label('book', b)}: co-author "${x}" isn't a healer`);
    if (claimed.healers.has(x)) problems.push(`${label('book', b)}: co-author ${claimedLine(x)}`);
  }
  if (coAuthors.length) row.co_healer_slugs = [...new Set(coAuthors)];
  queue.push({ table: 'books', title: b.slug || b.title, row });
}

// Co-authors added to books already in (migration 0027):
// "co_authorships": [{ "book_slug": "…", "add": ["healer-slug", …] }].
const coAuthorships = [];
for (const c of plan.co_authorships || []) {
  const [book] = await get(`books?select=id,slug,title,healer_slug,co_healer_slugs&slug=eq.${encodeURIComponent(c.book_slug)}`);
  if (!book) { problems.push(`co-authorship: no book with slug "${c.book_slug}"`); continue; }
  const before = book.co_healer_slugs || [];
  const add = (c.add || []).filter((x) => x !== book.healer_slug && !before.includes(x));
  for (const x of add) {
    if (!(await get(`healers?select=id&healer_slug=eq.${encodeURIComponent(x)}`)).length) problems.push(`co-authorship "${book.title}": "${x}" isn't a healer`);
  }
  if (claimed.healers.has(book.healer_slug)) problems.push(`co-authorship "${book.title}": ${claimedLine(book.healer_slug)}`);
  for (const x of add) if (claimed.healers.has(x)) problems.push(`co-authorship "${book.title}": ${claimedLine(x)}`);
  if (add.length) coAuthorships.push({ id: book.id, title: book.title, before, after: [...before, ...add] });
  else notes.push(`skip co-authorship "${book.title}": already done`);
}

// Hubs this teacher teaches at or on, a school or an organisation (0029, 0030):
// "teaches_at": [{ "hub": "white-tiger-qigong", "role": "founder" | "instructor" }].
// The older key "school" still works.
const hubLinks = [];
for (const s of plan.teaches_at || []) {
  const want = s.hub || s.school;
  const role = s.role || 'instructor';
  if (!HUB_ROLES.includes(role)) problems.push(`teaches at "${want}": role "${role}" isn't one of ${HUB_ROLES.join(', ')}`);
  const [hub] = await get(`healers?select=id,name,entity_type&healer_slug=eq.${encodeURIComponent(want)}`);
  if (!hub) { problems.push(`teaches at: no listing "${want}"`); continue; }
  if (!HUB_TYPES.includes(hub.entity_type)) { problems.push(`teaches at: "${hub.name}" isn't a school or organisation (it's ${hub.entity_type || 'individual'})`); continue; }
  if (claimed.healers.has(want)) { problems.push(`teaches at: ${claimedLine(want)}`); continue; }
  if (healer && (await get(`hub_teachers?select=id&hub_id=eq.${hub.id}&teacher_id=eq.${healer.id}`)).length) {
    notes.push(`skip teaches at "${hub.name}": already linked`);
    continue;
  }
  hubLinks.push({ hub_id: hub.id, name: hub.name, role });
}

for (const c of plan.courses || []) {
  fixSubjects('offering', c);
  if (!PRODUCT_TYPES.includes(c.product_type)) problems.push(`${label('offering', c)}: product_type "${c.product_type}" isn't one of ${PRODUCT_TYPES.join(', ')}`);
  // A shared programme (one hub page for a retreat several teachers lead) may
  // belong to more than one teacher; skip it only if this teacher has it already.
  // An item is the same item when its link AND title match (owner, 11 Nov
  // 2026; migration 0047). Two things sold on one real page are two items,
  // with the page's own link: never a made-up #fragment.
  const sameLink = healer ? await get(`courses?select=id,title&course_url=eq.${encodeURIComponent(c.url)}&healer_id=eq.${healer.id}`) : [];
  const queuedLink = queue.filter((q) => q.table === 'courses' && q.row.course_url === c.url);
  if ([...sameLink, ...queuedLink.map((q) => q.row)].some((x) => normTitle(x.title) === normTitle(c.title))) { notes.push(`skip ${label('offering', c)}: its link and title are already in`); continue; }
  if (existing.courses.find((x) => normTitle(x.title) === normTitle(c.title))) { notes.push(`skip ${label('offering', c)}: same title already in`); continue; }
  const courseRemoved = removedBy(slug, { url: c.url, title: c.title });
  if (courseRemoved) { notes.push(`skip ${label('offering', c)}: ${courseRemoved}`); continue; }
  queue.push({ table: 'courses', title: c.slug || c.title, row: {
    title: c.title, description: c.description || null, course_url: c.url, price: c.price || null,
    image_url: c.image || null, healer_id: healer?.id, subject_slugs: c.subjects, product_type: c.product_type,
    affiliate_status: 'none', start_date: c.start_date || null, end_date: c.end_date || null,
  } });
}

for (const f of plan.free_resources || []) {
  fixSubjects('free resource', f);
  if (!RESOURCE_TYPES.includes(f.resource_type)) problems.push(`${label('free resource', f)}: resource_type "${f.resource_type}" isn't one of ${RESOURCE_TYPES.join(', ')}`);
  const sameLink = await get(`free_resources?select=id,title&resource_url=eq.${encodeURIComponent(f.url)}`);
  const queuedLink = queue.filter((q) => q.table === 'free_resources' && q.row.resource_url === f.url);
  if ([...sameLink, ...queuedLink.map((q) => q.row)].some((x) => normTitle(x.title) === normTitle(f.title))) { notes.push(`skip ${label('free resource', f)}: its link and title are already in`); continue; }
  const resourceRemoved = removedBy(slug, { url: f.url, title: f.title });
  if (resourceRemoved) { notes.push(`skip ${label('free resource', f)}: ${resourceRemoved}`); continue; }
  queue.push({ table: 'free_resources', title: f.slug || f.title, row: {
    title: f.title, description: f.description || null, resource_url: f.url, resource_type: f.resource_type,
    image_url: f.image || null, healer_id: healer?.id, subject_slugs: f.subjects, is_featured: f.featured === true,
    start_date: f.start_date || null, end_date: f.end_date || null,
  } });
}

// The plan keeps what was found and decided.
const savePlan = () => fs.writeFileSync(planPath, `${JSON.stringify(plan, null, 2)}\n`);
savePlan();

const count = (t) => queue.filter((q) => q.table === t).length;
say(`To add on ${envName}: ${count('videos')} videos, ${count('books')} books, ${count('courses')} offerings, ${count('free_resources')} free resources${create ? ', and the healer' : ''}`);
coAuthorships.forEach((c) => say(`Co-authors for "${c.title}": ${c.after.join(', ')}`));
hubLinks.forEach((s) => say(`Teaches at ${s.name} (${s.role})`));
if (decisions.length) { say('Decided by default:'); decisions.forEach((d) => say(`  - ${d}`)); }
const already = notes.filter((n) => n.startsWith('skip '));
if (already.length) say(`Skipped ${already.length} already in or removed by their owner${args.includes('--verbose') ? ':' : ' (--verbose lists them)'}`);
if (args.includes('--verbose')) already.forEach((n) => say(`  - ${n}`));
const otherNotes = notes.filter((n) => !n.startsWith('skip '));
if (otherNotes.length) { say('Notes:'); otherNotes.forEach((n) => say(`  - ${n}`)); }
const health = healthHits(plan);
if (health.length) {
  say('Health check (README §18.4: out only if it claims to cure or treat a disease or condition, or to replace medical care):');
  health.forEach(([where, title, words]) => say(`  - ${where} "${title}": ${words.join(', ')}`));
}
if (unsolved.length) { say('UNSOLVED (find these, or set the image to null for none):'); unsolved.forEach((u) => say(`  - ${u}`)); }
if (problems.length) { say('PROBLEMS (need a decision):'); problems.forEach((p) => say(`  - ${p}`)); }

if (plan.healer?.update && Object.keys(plan.healer.update).length) say(`Healer changes: ${Object.keys(plan.healer.update).join(', ')}`);
if (!doInsert) process.exit(problems.length || unsolved.length ? 2 : 0);
if (problems.length || unsolved.length) { say('Nothing inserted.'); process.exit(2); }

// ── Insert ───────────────────────────────────────────────────────────────
const logPath = planPath.replace(/\.json$/, `.${envName}.inserted.json`);
const log = fs.existsSync(logPath) ? JSON.parse(fs.readFileSync(logPath, 'utf8')) : { env: envName, healer: null, rows: [] };
log.at = new Date().toISOString();
const saveLog = () => fs.writeFileSync(logPath, `${JSON.stringify(log, null, 2)}\n`);

if (create) {
  const isAscended = create.tier === 'ascended_master';
  const availability = create.entity_type === 'individual' ? (create.availability || 'worldwide') : 'worldwide';
  healer = await insert('healers', {
    name: create.name, healer_slug: slug, bio: create.bio || null, tier: create.tier,
    entity_type: create.entity_type, image_urls: create.image_urls, subject_slugs: create.subjects,
    birth_year: isAscended ? create.birth_year || null : null, death_year: isAscended ? create.death_year : null,
    availability_type: AVAILABILITY[availability],
    city: isAscended ? null : create.city || null, country: isAscended ? null : create.country || null,
    contact_email: create.contact_email || null, booking_url: create.booking_url || null,
    // Where the email is published, and the contact form when there is none
    // (owner, 5 Nov 2026; migration 0039). Only URLs: some older plans
    // describe the source in words.
    contact_email_source: create.contact_email && /^https?:\/\//.test(plan.sprint?.email_source || '') ? plan.sprint.email_source : null,
    contact_form_url: /^https?:\/\//.test(plan.sprint?.contact_form_url || '') ? plan.sprint.contact_form_url : null,
    // Whose inbox it is (0048): healer.create.contact_recipient_type, or
    // sprint.contact_recipient_type beside sprint.email_source.
    ...(create.contact_email && (await has0048())
      ? { contact_recipient_type: create.contact_recipient_type ?? plan.sprint?.contact_recipient_type ?? null }
      : {}),
    website_url: create.website_url || null, youtube_url: create.youtube_url || null,
    instagram_url: create.instagram_url || null, facebook_url: create.facebook_url || null,
    twitter_url: create.twitter_url || null, tiktok_url: create.tiktok_url || null,
    founded_year: create.founded_year || null,
  });
  log.healer = { id: healer.id, healer_slug: slug };
  saveLog();
  for (const q of queue) if ('healer_id' in q.row) q.row.healer_id = healer.id;
}
const update = { ...(plan.healer.update || {}) };
if (!create && healer && Object.keys(update).length) {
  const before = Object.fromEntries(Object.keys(update).map((k) => [k, healer[k] ?? null]));
  const r = await fetch(`${BASE}/rest/v1/healers?id=eq.${healer.id}`, { method: 'PATCH', headers, body: JSON.stringify(update) });
  if (!r.ok) throw new Error(`UPDATE healer: ${r.status} ${await r.text()}`);
  log.healer_update = { id: healer.id, before };
  saveLog();
  say(`  ~ healers ${slug}: ${Object.keys(update).join(', ')}`);
}
let skippedShared = 0;
for (const q of queue) {
  q.row.slug = await uniqueSlug(q.table, q.title);
  let r;
  try {
    r = await insert(q.table, q.row);
  } catch (e) {
    // Before 0031 an offering link can belong to one listing only. Leave the
    // shared one out; running the plan again after 0031 adds it.
    if (q.table === 'courses' && /courses_url_unique/.test(e.message)) { say(`  skip offering "${q.row.title}": shared link, needs 0031`); skippedShared += 1; continue; }
    // Before 0047 a link can hold one item only (per listing for offerings,
    // across the table for free resources). Leave the second item on the same
    // page out; running the plan again after 0047 adds it.
    if (/courses_url_healer_unique|free_resources_url_unique/.test(e.message)) {
      say(`  skip ${q.table === 'courses' ? 'offering' : 'free resource'} "${q.row.title}": same link as another item, needs 0047`);
      skippedShared += 1;
      continue;
    }
    throw e;
  }
  log.rows.push({ table: q.table, id: r.id, slug: r.slug, title: r.title });
  saveLog();
}
for (const c of coAuthorships) {
  const r = await fetch(`${BASE}/rest/v1/books?id=eq.${c.id}`, { method: 'PATCH', headers, body: JSON.stringify({ co_healer_slugs: c.after }) });
  if (!r.ok) throw new Error(`UPDATE book co-authors "${c.title}": ${r.status} ${await r.text()}`);
  (log.co_author_updates ||= []).push({ id: c.id, title: c.title, before: c.before });
  saveLog();
  say(`  ~ books "${c.title}": co-authors ${c.after.join(', ')}`);
}
for (const s of hubLinks) {
  const r = await insert('hub_teachers', { hub_id: s.hub_id, teacher_id: healer.id, role: s.role });
  log.rows.push({ table: 'hub_teachers', id: r.id, title: `${slug} teaches at ${s.name}` });
  saveLog();
  say(`  + teaches at ${s.name} (${s.role})`);
}
plan.images_final = true;
savePlan();
say(`Inserted ${queue.length - skippedShared + hubLinks.length} rows${create ? ' and the healer' : ''}${coAuthorships.length ? `, co-authors on ${coAuthorships.length} book(s)` : ''}. Log: ${path.relative(process.cwd(), logPath)}`);
