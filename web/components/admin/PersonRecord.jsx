'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '@/utils/supabase.js';
import ConfirmDelete from './ConfirmDelete.jsx';
import DiscoveriesTab from './DiscoveriesTab.jsx';
import { StatusPill } from './QueueTable.jsx';
import { deriveStatus, hasVisibleStatus, timeAgo } from './queue.js';
import { Placeholder } from './AdminPlaceholders.jsx';

// No Activity tab, by design (migration 0021): admin sees totals in
// Admin → Activity, never one person's browsing.
const TABS = ['Profile', 'Content', 'Discoveries', 'Admin Notes'];

const TIER_WORDS = {
  superhero: 'Superhero',
  ascended_master: 'Ascended Master',
  luminary: 'Luminary',
  local_hero: 'Local Hero',
};

function formatDate(value) {
  if (!value) return '—';
  return new Date(value).toLocaleString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

const inputClass =
  'w-full rounded-lg border border-white/10 bg-[#0a0f1d] px-3 py-2 text-sm text-white placeholder:text-slate-600 focus:border-[#7c3aed] focus:outline-none';

const labelClass = 'text-[10px] font-bold uppercase tracking-wider text-slate-500';

function LabelledField({ label, children }) {
  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      <span className="mt-1 block">{children}</span>
    </label>
  );
}

function Field({ label, value, href }) {
  return (
    <div>
      <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{label}</dt>
      <dd className="mt-0.5 break-words text-sm text-white">
        {value ? (
          href ? (
            <a href={href} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300">
              {value}
            </a>
          ) : (
            value
          )
        ) : (
          <span className="text-slate-600">Not given</span>
        )}
      </dd>
    </div>
  );
}

/* ── CONTENT TAB ───────────────────────────────────────────────────────── */

function ContentList({ title, items, render }) {
  if (items.length === 0) return null;
  return (
    <div className="mt-6">
      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
        {title} · {items.length}
      </p>
      <ul className="mt-2 divide-y divide-white/5 rounded-xl border border-white/10">
        {items.map((item) => (
          <li key={item.id} className="px-4 py-2.5 text-sm">
            {render(item)}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ContentTab({ healer, content }) {
  if (!healer) {
    return <Placeholder icon="○" title="No profile linked yet" body="Content appears once this practitioner has been approved and a healer profile exists." />;
  }

  const counts = [
    ['Videos', content.videos.length],
    ['Books', content.books.length],
    ['Courses', content.courses.length],
    ['Resources', content.free_resources.length],
  ];
  const total = counts.reduce((sum, [, n]) => sum + n, 0);

  return (
    <>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {counts.map(([label, n]) => (
          <div key={label} className="rounded-xl border border-white/10 bg-[#0a0f1d] px-4 py-3">
            <p className="text-2xl font-black tabular-nums text-white">{n}</p>
            <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              {label}
            </p>
          </div>
        ))}
      </div>

      {total === 0 && (
        <p className="mt-6 text-sm text-slate-500">
          Nothing is tagged to <span className="font-mono text-xs">{healer.healer_slug}</span> yet.
          Add content from the Ingestion section.
        </p>
      )}

      {/* Links go to the public detail pages, which exist. There is no
          per-item editor in Ingestion to link to — that form only adds. */}
      <ContentList
        title="Videos"
        items={content.videos}
        render={(v) =>
          v.platform_url ? (
            <a href={v.platform_url} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300">
              {v.title}
            </a>
          ) : (
            <span className="text-white">{v.title}</span>
          )
        }
      />
      <ContentList
        title="Books"
        items={content.books}
        render={(b) => (
          <Link href={`/books/${b.slug}`} target="_blank" className="text-cyan-400 hover:text-cyan-300">
            {b.title}
          </Link>
        )}
      />
      <ContentList
        title="Courses & offerings"
        items={content.courses}
        render={(c) => (
          <Link href={`/offerings/${c.slug}`} target="_blank" className="text-cyan-400 hover:text-cyan-300">
            {c.title}
            {c.product_type ? <span className="ml-2 text-xs text-slate-500">{c.product_type}</span> : null}
          </Link>
        )}
      />
      <ContentList
        title="Free resources"
        items={content.free_resources}
        render={(r) => (
          <Link href={`/free-resources/${r.slug}`} target="_blank" className="text-cyan-400 hover:text-cyan-300">
            {r.title}
            {r.resource_type ? <span className="ml-2 text-xs text-slate-500">{r.resource_type}</span> : null}
          </Link>
        )}
      />
    </>
  );
}

/* ── ADMIN NOTES TAB ───────────────────────────────────────────────────── */

function NotesTab({ personId }) {
  const [notes, setNotes] = useState(null);
  const [draft, setDraft] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/admin/notes?id=${encodeURIComponent(personId)}`, { cache: 'no-store' });
      const json = await res.json();
      setNotes(json.notes || []);
      if (json.error) setError(json.message || json.error);
    } catch (err) {
      setError(err.message);
      setNotes([]);
    }
  }, [personId]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!cancelled) await load();
    })();
    return () => {
      cancelled = true;
    };
  }, [load]);

  const save = async () => {
    if (!draft.trim() || saving) return;
    setSaving(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: personId, body: draft }),
      });
      const json = await res.json();
      if (!res.ok || json.error) setError(json.message || json.error);
      else {
        setDraft('');
        await load();
      }
    } catch (err) {
      setError(err.message);
    }
    setSaving(false);
  };

  return (
    <>
      <p className="mb-4 text-xs text-slate-500">
        Internal only. These are never shown to the person they are about.
      </p>

      <div className="rounded-xl border border-white/10 bg-[#0a0f1d] p-4">
        <label htmlFor="note" className="sr-only">
          New note
        </label>
        <textarea
          id="note"
          rows={3}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add a note…"
          className="w-full resize-y rounded-lg border border-white/10 bg-[#111827] px-3 py-2 text-sm text-white placeholder:text-slate-600 focus:border-[#7c3aed] focus:outline-none"
        />
        <div className="mt-2 flex items-center justify-between gap-3">
          {error ? <span className="text-xs text-red-400">{error}</span> : <span />}
          <button
            type="button"
            onClick={save}
            disabled={saving || !draft.trim()}
            className="rounded-full bg-[#7c3aed] px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#6d28d9] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {saving ? 'Saving…' : 'Save note'}
          </button>
        </div>
      </div>

      {notes === null ? (
        <p className="mt-5 text-sm text-slate-500">Loading notes…</p>
      ) : notes.length === 0 ? (
        <p className="mt-5 text-sm text-slate-500">No notes yet.</p>
      ) : (
        <ul className="mt-5 space-y-3">
          {notes.map((n) => (
            <li key={n.id} className="rounded-xl border border-white/10 bg-[#0a0f1d] p-4">
              <p className="whitespace-pre-line text-sm leading-relaxed text-slate-200">{n.body}</p>
              <p className="mt-2 text-[11px] text-slate-600">
                {n.created_by || 'Admin'} · {formatDate(n.created_at)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

/* ── PROFILE TAB ───────────────────────────────────────────────────────── */

// The fields an admin may correct on somebody's behalf. Kept in step with
// PROFILE_COLUMNS in app/api/admin/person/route.js, which is the allowlist that
// actually enforces it — this list only decides what gets a box drawn round it.
const TEXT_FIELDS = [
  ['full_name', 'Name'],
  ['modality', 'Modality'],
  ['location_city', 'City'],
  ['location_country', 'Country'],
  ['website_url', 'Website'],
  ['booking_url', 'Booking URL'],
  ['youtube_url', 'YouTube'],
  ['instagram_url', 'Instagram'],
  ['facebook_url', 'Facebook'],
  ['tiktok_url', 'TikTok'],
  ['twitter_url', 'X / Twitter'],
  ['availability_type', 'Availability'],
];

// FROM THE LISTING (owner, 26 Nov 2026, after Kaedrich Olsen): for an
// account that manages a listing, what the public listing says, which is
// what they edit in My Account. Display only: edited on the listing itself.
// The account's once-only emails, with dates (owner, 30 Nov 2026): the
// welcome, the finish-your-listing reminder (D14) and the rest.
const EMAIL_NAMES = {
  explorer_welcome: 'Welcome (B1)',
  explorer_day4: 'Day 4 (B2)',
  practitioner_welcome: 'Practitioner welcome (D1)',
  application_received: 'Application received (D2)',
  claim_request_received: 'Claim request received (D5)',
  ownership_check: 'Ownership check (D6)',
  claim_approved: 'Claim approved (D7)',
  application_reminder: 'Finish your listing reminder (D14)',
};

function EmailsSent({ sends }) {
  if (!sends?.length) return null;
  return (
    <div className="mt-3 text-xs text-slate-400">
      <p className="font-semibold text-slate-500">Emails sent</p>
      <ul className="mt-1 space-y-0.5">
        {sends.map((s) => (
          <li key={`${s.kind}-${s.ref}`}>
            {EMAIL_NAMES[s.kind] || s.kind.replace(/_/g, ' ')}
            <span className="text-slate-600"> · {formatDate(s.sent_at)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FromTheListing({ healer }) {
  const photos = (healer.image_urls || []).filter(Boolean);
  if (!photos.length && healer.image_url) photos.push(healer.image_url);
  const place = [healer.city, healer.country].filter(Boolean).join(', ');
  const links = [
    ['Website', healer.website_url],
    ['Booking', healer.booking_url],
    ['YouTube', healer.youtube_url],
    ['Instagram', healer.instagram_url],
    ['Facebook', healer.facebook_url],
    ['TikTok', healer.tiktok_url],
    ['X / Twitter', healer.twitter_url],
  ];
  return (
    <section>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="text-sm font-bold text-white">From the listing</h3>
        <Link
          href={`/admin/content/${encodeURIComponent(healer.healer_slug)}`}
          className="text-xs font-bold text-[#a78bfa] hover:text-white"
        >
          Edit it on the listing →
        </Link>
      </div>
      <p className="mt-1 text-[12px] leading-relaxed text-slate-500">
        What the public page shows, and what they edit in My Account. Shown here only.
      </p>
      {photos.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {photos.map((url) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={url} src={url} alt="" referrerPolicy="no-referrer" className="h-16 w-16 rounded-lg border border-white/10 object-cover" />
          ))}
        </div>
      )}
      <dl className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Name" value={healer.name} href={`/healers/${healer.healer_slug}`} />
        <Field label="Contact email" value={healer.contact_email} />
        <Field label="Place" value={place} />
        <Field label="Availability" value={healer.availability_type} />
        {links.map(([label, url]) => (
          <Field key={label} label={label} value={url} href={url || undefined} />
        ))}
        <Field label={`Subjects · ${(healer.subject_slugs || []).length}`} value={(healer.subject_slugs || []).join(', ')} />
        <div className="sm:col-span-2">
          <dt className={labelClass}>Bio</dt>
          <dd className="mt-0.5 max-h-40 overflow-y-auto whitespace-pre-line text-sm leading-relaxed text-white">
            {healer.bio || <span className="text-slate-600">Not given</span>}
          </dd>
        </div>
      </dl>
    </section>
  );
}

function ProfileTab({ profile, healer, onSaved }) {
  const [draft, setDraft] = useState(profile);
  const [subjects, setSubjects] = useState([]);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  // Reset whenever the record behind this reloads, so a save elsewhere on the
  // page does not leave a stale draft on screen.
  useEffect(() => {
    setDraft(profile);
  }, [profile]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data } = await supabase.from('subjects').select('slug, name').order('name');
      if (!cancelled) setSubjects(data || []);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const changes = useMemo(() => {
    const out = {};
    for (const [key] of TEXT_FIELDS) {
      if ((profile[key] ?? null) !== (draft[key] ?? null)) out[key] = draft[key] ?? null;
    }
    if ((profile.bio ?? null) !== (draft.bio ?? null)) out.bio = draft.bio ?? null;
    if ((profile.user_type ?? null) !== (draft.user_type ?? null)) out.user_type = draft.user_type;
    if (
      JSON.stringify(profile.subject_slugs || []) !== JSON.stringify(draft.subject_slugs || [])
    ) {
      out.subject_slugs = draft.subject_slugs || [];
    }
    return out;
  }, [profile, draft]);

  const dirty = Object.keys(changes).length > 0;
  const set = (key, value) => setDraft((prev) => ({ ...prev, [key]: value }));

  const toggleSubject = (slug) => {
    const current = draft.subject_slugs || [];
    set(
      'subject_slugs',
      current.includes(slug) ? current.filter((s) => s !== slug) : [...current, slug]
    );
  };

  const save = async () => {
    if (!dirty || saving) return;
    setSaving(true);
    setToast(null);
    try {
      const res = await fetch('/api/admin/person', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: profile.id, profile: changes }),
      });
      const json = await res.json();
      if (!res.ok || json.error) {
        setToast({ type: 'error', message: json.message || json.error || `Save failed (${res.status})` });
      } else {
        const n = Object.keys(changes).length;
        setToast({ type: 'success', message: `Saved. ${n} field${n === 1 ? '' : 's'} updated.` });
        await onSaved?.();
      }
    } catch (err) {
      setToast({ type: 'error', message: err.message });
    }
    setSaving(false);
  };

  return (
    <>
      {healer && <FromTheListing healer={healer} />}

      {healer && (
        <div className="mb-4 mt-8 border-t border-white/10 pt-6">
          <h3 className="text-sm font-bold text-white">What they applied with</h3>
          <p className="mt-1 text-[12px] leading-relaxed text-slate-500">
            The account’s own application form. Empty when they claimed a listing we already had, since they never
            filled it in. Saving here changes only the account, never the listing.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {TEXT_FIELDS.map(([key, label]) => (
          <LabelledField key={key} label={label}>
            <input
              type="text"
              value={draft[key] ?? ''}
              onChange={(e) => set(key, e.target.value === '' ? null : e.target.value)}
              className={inputClass}
            />
          </LabelledField>
        ))}

        <LabelledField label="Account type">
          <select
            value={draft.user_type || 'explorer'}
            onChange={(e) => set('user_type', e.target.value)}
            className={inputClass}
          >
            <option value="practitioner">Practitioner</option>
            <option value="explorer">Explorer</option>
          </select>
        </LabelledField>

        <Field label="Entity type" value={healer?.entity_type} />

        <div className="sm:col-span-2">
          <LabelledField label="Bio">
            <textarea
              rows={6}
              value={draft.bio ?? ''}
              onChange={(e) => set('bio', e.target.value === '' ? null : e.target.value)}
              className={`${inputClass} resize-y leading-relaxed`}
            />
          </LabelledField>
        </div>

        <div className="sm:col-span-2">
          <p className={labelClass}>Subjects · {(draft.subject_slugs || []).length}</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {subjects.map((s) => {
              const on = (draft.subject_slugs || []).includes(s.slug);
              return (
                <button
                  key={s.slug}
                  type="button"
                  onClick={() => toggleSubject(s.slug)}
                  aria-pressed={on}
                  className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    on
                      ? 'border-[#7c3aed] bg-[#7c3aed]/20 text-white'
                      : 'border-slate-700 text-slate-400 hover:border-slate-500 hover:text-white'
                  }`}
                >
                  {s.slug}
                </button>
              );
            })}
          </div>
        </div>

        {/* READ-ONLY, each for its own reason.
            Email is not a column on user_profiles at all — it lives on
            auth.users, and changing it changes the identity every magic code is
            sent to. TODO: a deliberate "change sign-in email" action, with
            confirmation, not a text box among the others.
            The claim is set only by claim_healer_profile(), which re-checks the
            person's email against the healer row; a box here would be a way
            round that check, so the API refuses the column outright.
            Status keeps the dedicated control above — it is the one field with
            a trigger pinned against every caller but the service role. */}
        <div className="sm:col-span-2">
          <dl className="grid grid-cols-1 gap-4 border-t border-white/10 pt-4 sm:grid-cols-3">
            <Field label="Email (sign-in identity)" value={profile.email} />
            <Field
              label="Linked healer (claim)"
              value={profile.linked_healer_slug}
              href={profile.linked_healer_slug ? `/healers/${profile.linked_healer_slug}` : undefined}
            />
            <Field label="Verification status" value={profile.verification_status} />
          </dl>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
        <button
          type="button"
          onClick={save}
          disabled={!dirty || saving}
          className="rounded-full bg-[#7c3aed] px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#6d28d9] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {saving ? 'Saving…' : 'Save changes'}
        </button>
        <button
          type="button"
          onClick={() => {
            setDraft(profile);
            setToast(null);
          }}
          disabled={!dirty || saving}
          className="rounded-full border border-white/15 px-4 py-2 text-xs font-bold text-slate-300 transition-colors hover:bg-white/5 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          Discard
        </button>
        <span className="text-xs text-slate-500">
          {dirty
            ? `${Object.keys(changes).length} unsaved change${Object.keys(changes).length === 1 ? '' : 's'}`
            : 'No changes'}
        </span>
        {toast && (
          <span className={`text-xs ${toast.type === 'success' ? 'text-emerald-400' : 'text-red-400'}`}>
            {toast.message}
          </span>
        )}
      </div>
    </>
  );
}

/* ── THE RECORD ────────────────────────────────────────────────────────── */

export default function PersonRecord({ personId, onBack, backLabel, onChanged }) {
  const router = useRouter();
  const [data, setData] = useState(null);
  const [tab, setTab] = useState('Profile');
  const [savingStatus, setSavingStatus] = useState(false);
  const [toast, setToast] = useState(null);

  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);
  const [deleted, setDeleted] = useState(null);
  // "Send confirmation": D13 to the account's address. On unless unticked.
  const [sendConfirmation, setSendConfirmation] = useState(true);

  const load = useCallback(async () => {
    const res = await fetch(`/api/admin/person?id=${encodeURIComponent(personId)}`, { cache: 'no-store' });
    const json = await res.json();
    setData(json);
  }, [personId]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const res = await fetch(`/api/admin/person?id=${encodeURIComponent(personId)}`, { cache: 'no-store' });
      const json = await res.json();
      if (cancelled) return;
      setData(json);
    })();
    return () => {
      cancelled = true;
    };
  }, [personId]);

  if (!data) return <Placeholder icon="◴" title="Loading record…" />;
  if (data.error) return <Placeholder icon="⚠" title="Could not load this record" body={data.message || data.error} />;

  const p = data.profile;
  const healer = data.healer;
  const practitioner = p.user_type === 'practitioner';
  const initial = ((p.full_name || p.email || '?').trim()[0] || '?').toUpperCase();

  // "Unnamed account" was accurate and useless — most explorers never give a
  // name, so the whole list read the same. The email's local part is what the
  // person actually calls themselves, and it is already on screen beneath.
  const displayName =
    (p.full_name || '').trim() || (p.email ? p.email.split('@')[0] : '') || 'Explorer';

  // An explorer has one profile picture; a practitioner has a gallery, because
  // a listing is judged on more than one photograph. The extras are kept in the
  // database either way — someone rejected back to explorer keeps what they
  // uploaded, and gets it back if they resubmit — they are simply not shown.
  const allImages = Array.isArray(p.image_urls) ? p.image_urls.filter(Boolean) : [];
  const images = practitioner ? allImages : allImages.slice(0, 1);

  // Back to the Inbox is the only status change made here. Approving or
  // declining happens in the Inbox, which makes the listing and sends D3 or
  // D4; setting the word "approved" here did neither (22 Oct 2026).
  const sendBackToQueue = async () => {
    setSavingStatus(true);
    setToast(null);
    try {
      const res = await fetch('/api/admin/person', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: personId, verification_status: 'pending' }),
      });
      const json = await res.json();
      if (!res.ok || json.error) setToast({ type: 'error', message: json.message || json.error });
      else {
        setToast({ type: 'success', message: 'Back in the Inbox as pending. Approve or decline it there.' });
        await load();
        onChanged?.();
      }
    } catch (err) {
      setToast({ type: 'error', message: err.message });
    }
    setSavingStatus(false);
  };

  const confirmDelete = async () => {
    if (deleting) return;
    setDeleting(true);
    setDeleteError(null);
    try {
      const res = await fetch('/api/admin/person', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: personId, notify: sendConfirmation }),
      });
      const json = await res.json();
      if (!res.ok || json.error) {
        // Left open on purpose. A modal that closes on failure is
        // indistinguishable from one that closed on success.
        setDeleteError(json.message || json.error || `Delete failed (${res.status})`);
        setDeleting(false);
        return;
      }

      setDeleted(
        (json.orphaned_healer_slug
          ? `Account deleted. The healer listing "${json.orphaned_healer_slug}" is now unclaimed.`
          : 'Account deleted.') +
          (json.notified === true
            ? ' They have been emailed a confirmation.'
            : json.notified === false
              ? ' The confirmation email did not go.'
              : '')
      );
      // Refresh the dashboard payload so the list this returns to no longer
      // carries the row, then go back to it.
      await onChanged?.();
      setTimeout(() => router.push('/admin/people'), 900);
    } catch (err) {
      setDeleteError(err.message);
      setDeleting(false);
    }
  };

  // Discoveries are for explorers only (personal discovery editions, 0026).
  const visibleTabs = practitioner
    ? TABS.filter((t) => t !== 'Discoveries')
    : TABS.filter((t) => t !== 'Profile' && t !== 'Content');

  return (
    <>
      <button
        type="button"
        onClick={onBack}
        className="mb-5 rounded-full border border-white/15 px-4 py-1.5 text-xs font-bold text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
      >
        ← {backLabel}
      </button>

      <div className="rounded-2xl border border-white/10 bg-[#111827] p-5 md:p-6">
        <div className="flex flex-wrap items-start gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#7c3aed] text-xl font-bold text-white">
            {initial}
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="text-xl font-bold text-white">{displayName}</h3>
            <p className="break-all text-sm text-slate-400">{p.email}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                  practitioner
                    ? 'border-cyan-500/40 bg-cyan-500/10 text-cyan-300'
                    : 'border-slate-700 bg-slate-800 text-slate-400'
                }`}
              >
                {practitioner ? 'Practitioner' : 'Explorer'}
              </span>
              {hasVisibleStatus(p) && <StatusPill status={deriveStatus(p)} />}
              {healer && (
                <span className="rounded-full border border-violet-500/40 bg-violet-500/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-violet-300">
                  {TIER_WORDS[healer.tier] || healer.tier}
                </span>
              )}
            </div>
            {/* The images they uploaded. The Inbox reviewer already showed
                these; the record is where someone looks when deciding what a
                person actually is, and it was the one place they were missing. */}
            {images.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {images.map((url) => (
                  <a key={url} href={url} target="_blank" rel="noopener noreferrer">
                    <img
                      referrerPolicy="no-referrer"
                      src={url}
                      alt=""
                      loading="lazy"
                      className="h-14 w-14 rounded-lg border border-white/10 object-cover transition-transform hover:scale-105"
                    />
                  </a>
                ))}
              </div>
            )}

            <p className="mt-2 text-xs text-slate-600">
              Member since {formatDate(p.created_at)}
              {p.last_sign_in_at ? ` · last seen ${timeAgo(p.last_sign_in_at)} ago` : ''}
            </p>
            <EmailsSent sends={data.emailsSent} />
          </div>

          {healer && (
            <Link
              href={`/healers/${healer.healer_slug}`}
              target="_blank"
              className="rounded-full border border-white/20 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-white/5"
            >
              Open public profile →
            </Link>
          )}
        </div>

        {/* ACTIONS. Edit Status is wired because it is reversible and the
            service role is the only thing that may write that column. Message
            has no table yet. Delete Account is NOT wired: it cascades through
            the profile, saved favourites and these notes, and it deletes the
            auth user — irreversible from here and far too much to hang off one
            click without a typed confirmation. */}
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-5">
          {/* Verification belongs to practitioners. An explorer is not pending,
              approved or rejected — they have an account — and offering a
              dropdown would invite setting a state that means nothing, on a row
              that may still carry a stale 'rejected' from a review cycle that
              ended when they were reverted. */}
          {hasVisibleStatus(p) &&
            (p.verification_status === 'pending' ? (
              <span className="text-xs text-slate-500">Approve or decline it in the Inbox.</span>
            ) : (
              <button
                type="button"
                onClick={sendBackToQueue}
                disabled={savingStatus}
                className="rounded-full bg-[#7c3aed] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#6d28d9] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {savingStatus ? 'Saving…' : 'Send back to the Inbox'}
              </button>
            ))}
          <button
            type="button"
            title="Messaging coming soon"
            className="cursor-not-allowed rounded-full border border-slate-700 px-4 py-2 text-xs font-bold text-slate-600"
          >
            Message
          </button>
          {/* Wired now that there IS a confirmation step. Kept visually apart
              from the primary action: a red outline, at the end of the row. */}
          <button
            type="button"
            onClick={() => {
              setDeleteError(null);
              setDeleted(null);
              setConfirmingDelete(true);
            }}
            className="rounded-full border border-red-500/40 px-4 py-2 text-xs font-bold text-red-400 transition-colors hover:bg-red-500/10 hover:text-red-300"
          >
            Delete account
          </button>
        </div>

        {toast && (
          <p
            className={`mt-3 text-xs ${toast.type === 'success' ? 'text-emerald-400' : 'text-red-400'}`}
          >
            {toast.message}
          </p>
        )}
      </div>

      <div className="mt-5 flex flex-wrap gap-1 border-b border-white/10">
        {visibleTabs.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`rounded-t-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
              tab === t
                ? 'border-b-2 border-[#7c3aed] text-white'
                : 'text-slate-500 hover:text-white'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-5">
        {tab === 'Profile' && practitioner && (
          <ProfileTab
            profile={p}
            healer={healer}
            onSaved={async () => {
              await load();
              onChanged?.();
            }}
          />
        )}

        {tab === 'Content' && practitioner && <ContentTab healer={healer} content={data.content} />}
        {tab === 'Discoveries' && !practitioner && <DiscoveriesTab personId={personId} />}
        {tab === 'Admin Notes' && <NotesTab personId={personId} />}
      </div>

      <ConfirmDelete
        open={confirmingDelete}
        title={`Delete ${displayName}?`}
        body="This will permanently remove their account and cannot be undone."
        consequences={[
          'Their profile and everything they saved to My Library',
          'Every internal admin note written about them',
          'Their sign-in identity — the email can register again from scratch',
          ...(p.linked_healer_slug
            ? [`Their public healer listing "${p.linked_healer_slug}" is NOT deleted; it becomes unclaimed`]
            : []),
        ]}
        confirmLabel="Delete account"
        busy={deleting}
        error={deleteError}
        done={deleted}
        onCancel={() => setConfirmingDelete(false)}
        onConfirm={confirmDelete}
      >
        <label className="mt-3 flex items-center gap-2 text-xs text-slate-300">
          <input
            type="checkbox"
            checked={sendConfirmation}
            onChange={(e) => setSendConfirmation(e.target.checked)}
            disabled={deleting}
            className="h-4 w-4 accent-[#7c3aed]"
          />
          Send confirmation — email them that their account has been deleted
        </label>
      </ConfirmDelete>
    </>
  );
}
