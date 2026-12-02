# Spiritpedia

A spiritual encyclopedia for the modern age: timeless wisdom, gathered in one
calm place, with an emotional way in. "How are you feeling today?" → "Lost" →
the teachers, videos, books and practices that meet you there.

**This README is the handover.** It is written for a developer taking the
project over tomorrow with no access to any earlier conversation. It was
rebuilt on 17 October 2026 and brought up to date on 22 October 2026 (the
email work, migrations 0024–0026, Inbox-only approval, no ✦; then the Firebase
move to love@spiritpedia.co, builds 23 and 24, and Android made ready for
Google Play), and again on 28 October 2026 (For You, co-authors, the
broken-image routine, builds 25–27, the store status and the open jobs below),
and on 30 October 2026 (the release plan, stale lines tidied), for the
end-of-session handover on 19 November 2026, and after the disk clean-up on
2 December 2026 (**start with "Start here" just below**), checked against the
code, not memory. Where it
and the code disagree, the code is right and this file should be fixed.

## Start here (handover, 19 Nov 2026; updated 2 Dec 2026)

A new session can pick up from this section alone; the detail is in the sections it
points to.

**First, after the 2 Dec 2026 clean-up** (the Mac froze with the disk full): the
reinstallable folders were removed, so before working on the website or the app run
`cd web && npm ci`, and `cd app && flutter pub get` (then `cd ios && pod install` before
an iOS build). Full list: §22, "After a clean-up". Nothing in git, `docs/`, `supabase/`,
the env files, `~/.secrets` or the release builds was touched.

**Where things stand on 2 Dec 2026**
- **Done and live:**
  - **0058**, on dev and live. Who approved an owner's submission is recorded, and the
    listing's Change log shows what its owner added, changed and removed. Checked on
    Asha Carolyn Young's listing.
  - **Asha's course** "Quantum-Touch Level 1" is live. Her removed workshop can't come
    back, and the card shows **$350**.
  - **Cynthia Abulafia** (incomplete application, same email as her listing) was
    approved as a claim on 1 Dec. Her listing is claimed and its journey stopped.
  - **D14 reminder:** the first one went to alcircle@gmail.com at 09:00 on 2 Dec.
  - **Sitemap:** `/sitemap.xml` is an index of pieces, rebuilt hourly.
- **In progress, nothing to do yet:**
  - the first **email 2s are due 8 Dec** (the daily 08:00 job);
  - BSWA's answer on the three monks' listings;
  - Andrea Kennedy's remaining items (Open items below).
- **Next:**
  - app **1.0.3**: deep links, the claim button on listing screens, and the card price
    badge;
  - the owner's daily routine (§20): broken images, then up to 50 journeys;
  - night sprints stay paused.

**Where things are**
- **App 1.0.2 (build 29) is live on the App Store and Google Play** (18 Nov 2026), and
  `main` holds it (`release/1.0.2` merged; the branch is kept). Next app release:
  **1.0.3, deep links, the "Claim this listing" button on listing screens, and the price badge rule (a long price shows its first amount, as the website's `web/utils/priceBadge.js`, 30 Nov 2026)** (needs the Play app-signing SHA-256 and Associated Domains for
  `co.spiritpedia.app`). Store builds are kept in `app/build/ios-release/`,
  `app/build/android-release/` and Xcode's Archives; never run `flutter clean` in `main`
  without moving them first (§13).
- **Website:** live at www.spiritpedia.co; a push that changes `web/` deploys.
  Migrations **0000–0058** are on dev and live (0058, 30 Nov: owner actions in the
  Change log, and who approved an owner's submission).
- **Outreach is running for real** (since 17 Nov 2026: email 1 goes to the listing's own
  address). The owner starts up to **50 journeys a day** from Admin → Outreach →
  **Up next** (§20). On 19 Nov: 52 journeys, 47 running; the first **email 2s are due
  on 8 Dec 2026** (the daily 08:00 job sends them).
- **Night sprints are paused** until every listing has been contacted (§20). The
  morning's first job is the broken images (§19).
- **Scheduled jobs** run on their own (§9.10); how to check each is healthy: §21.
- **Owner change and removal requests:** the standing rule is §20.1 (edit or remove in
  the admin, lock the listing, stop the journey, log it).

**Recent decisions (newest first)**
- 1 Dec (after Cynthia Abulafia): an incomplete application can be **approved as a
  claim** of an existing listing; a new listing stays blocked until it's finished. The
  listing with exactly their sign-up email is chosen by itself ("Same email as the
  listing: approve as a claim"; `sameEmailListing` in `utils/applicationClaim.js`).
- 30 Nov (after Asha Carolyn Young's course): who approved an owner's item is recorded,
  and the listing's Change log shows what its owner added, changed and removed
  (0058, `utils/ownerLog.js`); Admin → Content tags those items **Added by the owner**.
  Sprints add nothing to a **claimed** listing and never re-add a removed item by
  tidied link or same title (§18.4). A long price shows its first amount on cards
  (`utils/priceBadge.js`; the app in 1.0.3).
- 30 Nov: an incomplete application ("Skip for now") gets **D14, "Your Spiritpedia
  listing, whenever you're ready"**, once, 3 days after sign-up (signed Ross;
  `/api/cron/account-emails`), and My Account says "Your listing isn't finished yet"
  with **Finish your listing**. People → record lists **Emails sent**.
- 30 Nov: the sitemap is an index (`/sitemap.xml`) of pieces of at most 5,000 addresses
  (`/sitemaps/<section>-<n>.xml`, `utils/sitemapXml.js`): the single 4.9 MB file had
  outgrown what Vercel will return, so its hourly rebuild stopped on 27 Nov.
- 26 Nov (after Nigel Gee): Outreach shows the address each journey was **sent to**
  (`sent_to` on journeys and emails, 0057; `scripts/journey-sent-to.mjs` fills the past
  from Resend), bounces as **temporary** or **permanent** (`utils/bounce.js`; only
  permanent blocks), and Start **replaces** a running journey ("Replaced by a newer
  journey", stop reason `replaced`, which the claim trigger now leaves alone), so a
  claimed listing counts once. A contact email change is logged, and the admin lists
  every other place the old address is written (`utils/oldAddress.js`).
- 26 Nov (after Kaedrich Olsen): a claim links the account to the listing and leaves
  the application profile empty; owners edit the listing itself. Admin → People →
  Profile shows **From the listing** first for those accounts (display only). An
  account that manages a listing can't send the setup form again (`/api/profile/resubmit`).
- 26 Nov: email 1 of both sequences: the listing link, "The listing is yours to manage,
  for free…", and removal by reply; the claim button sits straight under the name.
- 23 Nov: an application can be **approved as a claim of an existing listing** (Inbox →
  the application → Listing → "Claim of …"; `/api/admin/practitioner` with `healerSlug`):
  no new listing, the account is linked (claimed, journey stopped), optionally the
  listing takes their bio, pictures and place (logged), and Admin → Claims records it.
  The Inbox warns when an application looks like a listing we have
  (`utils/applicationClaim.js`). Done for Flying Cloud Zen (Busshō Lahn) on live.
- 23 Nov: a listing or publisher address that doesn't exist but is **very close to a
  real one** redirects to it (`utils/nearSlug.js`: capitals and hyphens, one letter,
  whole words missing or added at the end; never when two listings are equally close,
  never for two letters). `/healers/flying-cloud-zen` → `flying-cloud-zen-community`.
- 23 Nov: every public listing page (healers of every kind, publishers) has **Is this
  you? Claim this listing** until it's claimed (`components/ClaimListingButton.jsx`;
  hidden when verified or official, or for someone who has died). Email 1 of both
  sequences now points to that button instead of offering the link by reply (copy docs
  updated first). The app gets the button in **1.0.3**.
- 23 Nov: **Upload** beside every image link in the admin (listing photos and logos,
  publisher logos, book, offering and free resource images): shrunk in the browser,
  checked and re-encoded by `/api/admin/upload-image` (sharp, 1600 px, JPG or PNG, hidden
  details removed), stored in the public `listing-images` bucket (migration 0056); the
  old picture is kept in the listing's change log (`api/admin/write` logs photo and logo
  changes). Videos keep their YouTube thumbnails.
- 20 Nov: BSWA removed at their request: `admin@bswa.org` is do not contact and is off
  Ajahn Brahm's and Ajahn Brahmali's listings; BSWA is on the do-not-revive list
  (§18.7). The owner now does both from the admin: **Do not contact this email
  address** (a listing's Outreach tab, Admin → Outreach) and Delete → **Removed at
  owner's request — never re-add** (migration 0055; §20.1). Whether the three monks'
  listings stay waits for BSWA's answer.
- 20 Nov: claimed wins: a claim marks the listing's journey Claimed whatever its state,
  keeping the replied date (migration 0054; §20.1).
- 19 Nov: the admin works at iPad sizes, portrait and landscape (the Inbox queue is one
  card per item below 1024 px).
- 18 Nov: owner requests are done within a day, with the listing locked "keep minimal",
  the journey stopped and the request logged; every claim stops its journey at once,
  also by a database trigger (migration 0053; §20.1). Andrea Kennedy (Mainstream Reiki)
  is locked and minimal (`docs/owner-requests/README.md`).
- 18 Nov: every outreach email is from "Ross at Spiritpedia", written as "I" and signed
  "Ross"; email 1 has one link only (the claim is offered by reply); emails 2–8 keep the
  claim link and the app footer. The Shift Network and Insight Timer are partnerships:
  no cold email.
- 18 Nov: the daily routine changed: night sprints paused, broken images first, up to
  50 journeys a day (§20).
- 18 Nov: disk cleared to 33 GB free; the iOS 18.2 simulator runtime, the Android
  emulator and NDK are kept on purpose (§13).
- 16 Nov: deep links moved to 1.0.3; the ingest identifies itself honestly and still
  obeys robots.txt.

**Open items**
- **Owner:** whether Andrea Kennedy's contact email, YouTube link and "Teaches on Omega
  Institute" line also come off her listing.
- **`web/.env.local`'s `CRON_SECRET` is stale** (live is fine: Vercel's and Supabase
  Vault's match). Regenerate it only if a local cron test needs it (§22).
- **Restore kit: complete** (owner, 19 Nov 2026); where each backup is: §22.
- **1.0.3**: deep links, the claim button on listing screens, and the card price badge
  showing a long price's first amount (`app/lib/shared/widgets/cards.dart`, as
  `web/utils/priceBadge.js`; owner, 30 Nov 2026). Then the open jobs list below (items
  marked done are done).
- The owner's own jobs are in the next table.

## Next steps: Ross's own jobs (owner, 11 Nov 2026; updated 19 Nov)

Not code. Dated, so it's clear what is late.

| Due | Job |
| :--- | :--- |
| Done | **Google Play:** store listing and screenshots, production access, and the release (1.0.2 live on 18 Nov 2026) |
| Daily, from 18 Nov 2026 | **Outreach:** up to 50 journeys a day from Admin → Outreach → Up next (§20); night sprints paused until every listing is contacted |
| Done (18 Nov 2026) | **App 1.0.2 (build 29):** live on the App Store and Google Play; `release/1.0.2` merged into `main`. Next app release: 1.0.3 (deep links) |
| Open | **Andrea Kennedy:** decide whether her contact email, YouTube link and Omega Institute line go too |
| Done (19 Nov 2026) | **Restore kit:** everything backed up (Apple Passwords and Google Drive; §22) |
| Open | **Amazon Associates:** payment and tax details (W-8BEN-E); add the App Store and Play links to the site list (owner doing it, 16 Nov); PA-API covers once eligible (plan in `docs/reports/2026-11-10-big-content-sprint.md` §5) |
| Open | **World of Books (Awin):** reapply after fixing the profile |
| Before 1 Feb 2027 | **Trader status (EU DSA):** declare it |
| Open | **The Shift Network:** referral programme sign-up |
| Open | **Insight Timer:** partnership email |
| Open | **Owner photos:** Ally Bogard; Kathie and Paul Scott (a photo of both) |

## Open jobs (30 October 2026; updated 19 Nov)

The list to pick up from. Each points to where the detail lives.

1. **Store status (19 Nov 2026): done.** 1.0 (27), 1.0.1 (28) and 1.0.2 (29) all
   shipped; **1.0.2 is live on the App Store and Google Play** (§10.1). Next: 1.0.3
   (deep links).
2. **Reviewer demo account: only if Apple asks.** It doesn't exist and isn't
   needed unless a reviewer asks for one. If it is ever built, it must not
   weaken sign-in for anyone else (codes are otherwise emailed; §14).
3. **Next.js security upgrade.** `web/package.json` asks for `^16.2.11`;
   16.4.0 is installed and 16.4.3 is the latest. Upgrade, run `npm test` and a
   local build, then push (a `web/` push deploys).
4. **Push notification package: shipped in 1.0.1** (owner's spec, 3 Nov
   2026; §9.11, §10.11). **Invitations only, never reminders of things
   undone.** Migration 0032, the website half and the hourly pg_cron job are
   on live. Still open: the welcome tray redesign (§16.1), and course and
   retreat reminders (later).
5. **Search.** In this order: **positive suggestions first** (what helps,
   before anything about the difficulty); **strict practice subjects** (a
   practice only under subjects it truly belongs to); then **search by
   meaning**. The crisis intercept stays first and unchanged, whatever
   changes (§11).
6. **Remaining Awaken Village Press authors** (§18, the ingestion log in
   §17.5). **Marjorie Warkentin waits for Amanda Johnson** (the press's
   founder).
7. **The morning broken-image routine** (§19): run it, swap books, offerings
   and free resources on live directly (standing OK), suggest teacher photos
   for approval, list dead videos for removal.
8. **Website, after launch:** port the app's features, the **For You** pill
   (what it needs: §10, For You rules, and `app/docs/personalisation.md`), and
   gentle **"better on the app"** prompts.
9. **Future companion apps:** **I AM by Spiritpedia** first, then
   **Consciousness by Spiritpedia**.
10. **Hubs: the app side: shipped in 1.0.1** (the website is done, §17.11). **Built for 1.0.1**
    (owner, 3 Nov 2026: a must for launch; build 28, §10.1): a school's page, Our Teachers on schools and organisations,
    "Teaches at…" / "Teaches on…" and the Schools & Academies shelf in the
    app. Also **Isaac Osborne and Natalie Ramon** for White Tiger once a photo
    is confirmed. **App check first:** the current app doesn't know the
    School and Organisation types; check how White Tiger Qigong, Skies and
    Flora and The Shift Network show in the app today, and handle them
    properly in this build.
11. **Sign-in history in the admin** (plan first; not built): per person,
    when they signed in, from Supabase's auth logs, so activity can be seen
    without copying codes.
12. **Near You is never empty: shipped** (app 1.0.1, and 1.0.2 sorts and
    never hides anyone; the website too; §10.8, plan
    `docs/reports/2026-11-03-near-you-plan.md`).
13. **Hub queue** (§18.7), in order:
    - **The Shift Network:** the first 100 are done (sprint 1, ranks 1–116;
      `docs/content-audits/shift-sprint-1/`). The rest of the 477 after
      review, from rank 117 (Judith Orloff, Ken Cohen, Sarah McCrum, Tyler
      Odysseus…), with the same brief and tools (`BRIEF.md`, `sprint.mjs`,
      `review.py`). Titles need the health check (§18.4).
    - **Insight Timer:** the hub, the 38 linked teachers and sprint 1 (97
      new teachers, ranks 1–116) are live
      (`docs/content-audits/insight-timer-sprint-1/`, report in
      `docs/reports/2026-10-31-insight-timer-sprint-1.md`). Sprint 2 from
      rank 117 of `insight-timer-faculty.json`; Catherine Wilde, Joshua
      Canter, Michael and Jahna, Marisa La Fata, Sara Clark and Keith Parker
      are already researched (plans ready, not inserted). Same brief and
      tools. Link to their Insight Timer pages; never copy tracks. Rupert
      Spira, Wim Hof and Elizabeth Gilbert wait for confirmation; Rod
      Stryker and Jason McGrice are parked.
    - **White Tiger Qigong's other 157 instructors** only if the school
      engages.
    - **Breathe and Flow:** revisit as a School if its 2027 online training
      opens.
    - **No founder profiles for couples** (Boho Beautiful, Breathe and Flow)
      for now: the couple stays the hub.
    - **Organisations stay in Explore These Channels** until there are 5 or
      more; then they get their own shelf (never a one-card shelf). Met on
      live on 1 Nov 2026 (7: The Shift Network, Insight Timer, Omega,
      Commune, Kripalu, Esalen, 1440). The website's **Retreat Centres &
      Platforms** shelf ("Discover Where They Teach") is live (1 Nov 2026,
      `web/utils/listings.js` → `splitOrganisations`, minimum 5); the app's
      goes in with the hubs app side in 1.0.1
      (`docs/reports/2026-11-01-organisations-shelf-live.md`).
    - **Megan SolarGlow stays out** (conspiracy content).
    - **Omega Institute and Commune:** both hubs, 20 linked teachers and
      sprint 1 (58 new teachers: 39 Omega, 19 Commune) are live
      (`docs/content-audits/omega-sprint-1/`, `commune-sprint-1/`, report in
      `docs/reports/2026-10-31-omega-commune-live.md`). Omega's current
      queue is done; its 67 past-faculty matches stay unlinked. Commune
      ranks 26–34 of `commune-faculty.json` are next (Noah Mazé, Jeff
      Krasno, Pedram Shojai, David Kessler…). Preethaji left out by the
      owner. Same brief and tools.
    - **Kripalu, Esalen and 1440 Multiversity:** the three hubs, 19 linked
      teachers and the retreat-centre hubs sprint (100 new teachers: 79
      Kripalu, 21 Esalen; 1440 has staff-only faculty, so none) are live
      (`docs/content-audits/retreat-hubs-sprint-1/`, report in
      `docs/reports/2026-11-01-retreat-hubs-live.md`). Next: Kripalu ranks
      are done; Esalen ranks 236–254 of `esalen-faculty.json`, with Russ
      Hudson and Dr. Raj Balkaran already researched (plans ready, not
      inserted). Past faculty (Kripalu 27, Esalen 22, 1440 17) stay
      unlinked. Masood Ali Khan, Marysia Miernowska, Leah Diamond and Stacia
      Butterfield left out by the owner. Same brief and tools.
    - **Future hubs** (owner, 31 Oct 2026): DailyOM (on hold until Ziff
      Davis gives written permission), Omega Institute and Commune (sprint 1
      live), Kripalu / Esalen / 1440 Multiversity (live), Spirit Rock and Insight
      Meditation Society, Mindvalley, Evolving Wisdom and Humanity's Team,
      Findhorn Foundation and Hollyhock, then Gaia (stricter curation). The
      order, the rotation rule and the retreats rule are in §18.7; The Shift
      Network and Insight Timer sprints continue in between.
14. **Image audit.** Individual listings with fewer than 3 photos, newest
    first: find up to 2 more photos that are clearly that person. Teacher
    photos need the owner's OK. Includes **Isaac Osborne and Natalie Ramon**
    (White Tiger, on hold) and the 12 single-photo Shift Network teachers:
    Jean Else, Richard Gordon, Neil Douglas-Klotz, Rob Schwartz, Master Alex
    Dong, Linda Star Wolf, Master Faye Li Yip, Gary Kraftsow, Trisha McCagh,
    John Stuart Reid, Dr. Karen Frances McCarthy, Lynn McKenzie.
15. **Published author badge.** Any teacher linked to a publishing house
    (`publisher_healers`) gets a badge beside the tier badge, e.g.
    "Published by Awaken Village Press", linked to the publisher. All
    published authors. Same style family as "Teaches at …". Website first;
    the app with the hubs app build (#10).
16. **Email pass and rule.** Back-fill `contact_email` for every living
    listing from Awaken Village Press onwards: published emails only, with
    the source URL; management or agent emails count; never guess or
    construct one; the contact-form URL as the fallback; skip Ascended
    Masters and estates. The rule itself is in §18.4 (owner, 31 Oct 2026).
    Also an admin **"No email"** filter.
    **Researched 5 Nov 2026** (all 220 living listings without an email):
    53 published emails, 150 contact forms, 17 nothing. Folder
    `docs/content-audits/email-pass-2026-11-05/`, report
    `docs/reports/2026-11-05-email-pass.md`. **Applied on dev and live
    (5 Nov 2026)** after the owner's decisions: 52 emails and 143 contact
    forms written (`apply.mjs`, logged); 168 living listings now without an
    email, of which 25 have no route at all (list in the report). The
    "No email" filter is live in Admin → Content; ingestion writes both
    columns from each plan. **Done.**
17. **Tier audit.** Check every listing's tier against follower evidence
    (Rod Stryker already fixed by the owner in admin), with the
    editorial-stature rule (§17.1) for raises. **What ingestion does today:**
    `scripts/ingest.mjs` neither checks follower numbers nor defaults a tier;
    it takes the tier written in the plan and refuses a missing or unknown one
    (a PROBLEM). The number check happens in the research that writes the
    plan (since Shift sprint 1 each plan records `sprint.tier_evidence`). It
    must always be checked, never defaulted.
18. **Feng shui subject.** A new subject `feng-shui`: pills, colour and
    emotion mappings for the owner's OK; add it to the canonical subject
    list (§17.3, `SUBJECT_TAXONOMY`, the app's mirror); tag existing items
    that fit (e.g. Davina MacKail from the Shift Network batch). The energy
    and intention side only, not interior design or wealth charms.
19. **Push ideas** (folded into the package, #4, on 3 Nov 2026):
    - **"How are you feeling today, {name}?"** Only for users who gave their
      name. Tap opens the search bar. Can be the first return invitation (10
      days away). The admin push composer gets a `{name}` placeholder with a
      no-name version.
    - **Once only: "It was lovely getting to know you, {name}. I'm here
      whenever you need me."** Sent the next day at 7pm local time after a
      first real visit (about 3 minutes, or a save, or a feeling search).
      Mention the subject they explored only if "Let Spiritpedia learn" is
      on. Counts towards the limits.
20. **Partnerships** (Ross, not code):
    - Sign up for The Shift Network Referral Partner programme, then use
      tracked links on Shift course offerings.
    - A personal email from Ross to Insight Timer about a partnership or
      affiliate deal, once a good number of their teachers are listed.
    - At launch, one email to White Tiger Qigong saying their teachers are
      listed.
    - Affiliate links never go in emails; featured content is never chosen
      by commission.
21. **Hero banner redesign** (website and app; plan first). **Today** (§10.6,
    §17.3): the billboard runs three Superheroes, then one Ascended Master,
    rotating every 8 s (`HomePageContent.js` on the website; the app
    mirrors it). The new design:
    - Superheroes already lead the first shelf, so the banner doesn't need
      to start with them. It opens with an **Ascended Master**.
    - The rotation then features **Local Heroes**, so every user sees them.
      Claimed and actively managed listings (Local Heroes and Luminaries) get
      extra airtime.
    - **"See yourself":** when a claimed practitioner signs in and lands on
      the home page, their banner shows an Ascended Master first, then
      **them**, every time they log in, with a different Ascended Master
      each time. Only if their listing is live and has a photo. This shows
      them the value of being on Spiritpedia, ahead of the £1/month
      listings. Other users never see the personal version; for them it's
      the normal rotation.
22. **Socials pass for tiers** (the Chrome sidebar with the owner's signed-in
    Chrome, not Claude Code). Read Instagram, Facebook, X and TikTok follower
    counts for every listing whose tier rests on YouTube only, starting with
    the 100 Shift Network teachers. Output: name, platform, count, profile
    URL, proposed tier. Claude Code applies the changes after the owner's OK.
    Feeds the tier audit (#17).
23. **Tier review request** (website and app; plan first; not built).
    Practitioners can apply to move up a tier.
    - A **"Request a tier review"** button in the practitioner account centre,
      next to Account type (website `/account`, the app's My Account; §9.5,
      §10.9).
    - **The modal:** a short reason, plus checkboxes for Instagram, YouTube,
      Facebook, TikTok, X, Insight Timer and Other (students, mailing list),
      each with a link field and a follower-count field. The tier thresholds
      are shown clearly, taken from the tier rule (§17.1: followers added
      together; 1M+ Superhero, 100k–999,999 Luminary, under 100k Local Hero;
      students as a recorded reason to go higher).
    - **Admin:** each request lands in the admin **Inbox** with the links
      ready to check, and is approved or declined with a reason box, like the
      other reviews there. An approval changes the tier and records the
      evidence and reason, as in a plan's `tier_evidence` and
      `tier_override`.
    - **Replies:** an approval sends a positive email (and a push once push is
      built, #4); a decline sends an email only, in a kind tone. Copy for the
      owner's OK first; no ✦.
    - **Limits:** one open request at a time per listing, and a gap after a
      decline (e.g. 30 days) before the next.
    - Overlaps with the tier audit (#17) and the socials pass (#22): the same
      rule and evidence format, so one listing's history reads the same
      whichever way its tier changed.
24. **Upcoming Retreats** (website and app; plan first). Make upcoming
    retreats a feature.
    - **Today:** retreats are a shelf inside Explore More (§17.3), fetched only
      when chosen, and dated offerings already disappear once past their
      `end_date`. There's no separate events shelf yet.
    - **The new shelf:** a strong **Upcoming Retreats** shelf on the Discover
      tab (website and app), soonest first, showing dates and place, fed by
      dated offerings with `product_type: retreat`. Retreat-centre hubs
      (§18.7 future hubs: Omega, Kripalu, Esalen, 1440, Spirit Rock, IMS,
      Findhorn, Hollyhock) bring their dated retreats in as offerings with
      `start_date` and `end_date`.
    - **Free for now;** later a paid promotion avenue (never sold as a tier,
      §17.1).
    - **A monthly expired-offerings check** (new routine; not yet set up):
      list offerings past their `end_date` or already started (the sprints'
      3-day rule) and remove or redate them after the owner's OK, so past
      retreats drop off cleanly and the shelf never shows old dates.
25. **Admin platform totals** (Admin → Activity, `GET /api/admin/activity`,
    §9.9; plan first; not built). Add catalogue totals beside the activity
    totals:
    - **Listings by type:** individuals, Schools, Organisations, Channels,
      Apps.
    - **Listings by tier:** Superhero, Luminary, Local Hero, Ascended Master.
    - **Claimed listings:** count and %.
    - **Contact coverage:** published email / contact form only / none.
    - **Hub links:** total teacher–hub links.
    These feed decisions such as the hero banner rotation (job #21).
26. **Affiliate expansion (after launch;** owner, 4 Nov 2026). Join
    mission-aligned programmes via Awin and others:
    - **Spiritual publishing and learning:** Sounds True, Mindvalley, Gaia,
      World of Books.
    - **Meditation apps:** Headspace, Calm.
    - **Retreats and experiences:** referral fees.
    - **Ross:** The Shift Network Referral Partner programme, and an Insight
      Timer partnership email.
    **Guardrails:** no pharma or prescription weight loss; no wellness gadgets
    or products sold on health claims; no banner or pop-up ad networks.
    Featured content is never chosen by commission, and affiliate links never
    go in emails.

---

The app has a second, more detailed file: **`app/README.md`**. The email
inventory is `docs/emails.md`, and the approved wording of every email is
`docs/email-copy-2026-10-21.md` (change wording there first); the admin's
how-to is `docs/admin-guide.md`; the personalisation rules are
`app/docs/personalisation.md`; website issues found while building the app are
`app/docs/website-followups.md`; everything to fill in on Google Play is
`docs/google-play.md`.

---

## Contents

1. [Where things stand](#1-where-things-stand)
2. [Rules for working on this project](#2-rules-for-working-on-this-project)
3. [Tech stack and how the pieces fit](#3-tech-stack-and-how-the-pieces-fit)
4. [Key identifiers](#4-key-identifiers)
5. [Where secrets live (names only)](#5-where-secrets-live-names-only)
6. [Repository layout](#6-repository-layout)
7. [The database](#7-the-database)
8. [Migrations](#8-migrations)
9. [The website](#9-the-website)
10. [The app](#10-the-app)
11. [The crisis intercept (website and app)](#11-the-crisis-intercept-website-and-app)
12. [Run, test, build and release](#12-run-test-build-and-release)
13. [This Mac: memory and disk](#13-this-mac-memory-and-disk)
14. [Test accounts must never cause an email](#14-test-accounts-must-never-cause-an-email)
15. [Things that will bite you](#15-things-that-will-bite-you)
16. [Known issues, open items and what's next](#16-known-issues-open-items-and-whats-next)
17. [Reference](#17-reference)
18. [Content ingestion](#18-content-ingestion)
19. [Fixing the broken-image queue (the morning routine)](#19-fixing-the-broken-image-queue-the-morning-routine)
20. [The daily routine (night sprint, morning, day)](#20-the-daily-routine-night-sprint-morning-day)
21. [Running Spiritpedia without Claude Code](#21-running-spiritpedia-without-claude-code)
22. [Restore on a new Mac](#22-restore-on-a-new-mac)

---

## 1. Where things stand

| | State on 19 November 2026 |
| :--- | :--- |
| **Website** | Live at **https://www.spiritpedia.co** (Next.js on Vercel). Every push that changes `web/` deploys to production |
| **App (iOS)** | Flutter, iPhone and iPad. **1.0.2 (29) is live on the App Store** (18 Nov 2026). Store builds: `app/build/ios-release/Spiritpedia-1.0.{0-27,1-28,2-29}.ipa`, archives in Xcode's Archives (`2026-10-28`, `2026-11-03`, `2026-11-17`) |
| **App (Android)** | The same code. **1.0.2 (29) is live on Google Play** (18 Nov 2026). Store builds: `app/build/android-release/Spiritpedia-1.0.{0-25,1-28,2-29}.aab`, signed with the upload key (§5) |
| **Database** | Supabase. Two projects: **live** (`uzmvcgew…`) and **dev** (`khtpbnof…`). Migrations `0000`–`0057` are on both |
| **Push** | Firebase Cloud Messaging only, with an APNs key, in two Firebase projects owned by **love@spiritpedia.co** (live `spiritpedia-ad62b`, dev `spiritpedia-dev-5e4d5`). The hourly run is called by Supabase pg_cron (§9.10) |
| **Emails** | Outreach journeys are **real** since 17 Nov 2026 (email 1 goes to the listing's own address; up to 50 started a day, §20). Day 4 is live. Personal discovery editions are built but **off** until `DISCOVERY_EDITIONS=on` is set on Vercel (§9.7a) |
| **Repository** | `https://github.com/EliteArtists/spiritpedia`, branch `main` (plus the merged `release/1.0.2`). No staging environment, no feature flags |

Before 1.0.3, check the App Privacy label (§12.6) still matches what the app
collects.

---

## 2. Rules for working on this project

These have held throughout and the project owner expects them.

1. **Plan first; build after an OK.** Show a plan (and any migration's SQL)
   before building.
2. **Never print secrets.** Scripts read keys from the env files without
   echoing them. The project owner pastes secret keys into files themselves.
3. **Nothing touches the live site or live database without approval.**
   - **Migrations: dev first, then live.** The project owner pastes each SQL
     file into the Supabase SQL editor. Check dev with throwaway accounts
     (deleted afterwards) and live with read-only checks only.
   - **Pushes that change `web/` deploy live**, so show the diff and wait for an
     OK first. Pushes that only change `app/`, `supabase/`, `docs/` or the root
     README don't deploy.
4. **Never loosen RLS, and never put the service-role key in the app.** The
   anon key is public by design. Writes that need the server's key go through
   the website's API routes.
5. **Admin API calls (`/auth/v1/admin/...`) are for dev only.**
6. **The crisis intercept stays first and unchanged in every search box,** and
   its tests must pass (§11).
7. **Test accounts never cause an email** (§14).
8. **App builds:** bump the build number before every TestFlight upload; run
   `flutter analyze` and `flutter test` and show the simulator before building.
9. **Dashboard work** (Supabase, Vercel, Firebase, App Store Connect): the
   project owner does it from exact, numbered, click-by-click steps.
10. **Don't commit `web/AGENTS.md`** (gitignored; `next dev` rewrites it).
11. **On this Mac:** one simulator at a time, the Xcode app kept closed, and
    never the full test suite during a simulator tour (§13).
12. **Approve or decline applications only in Admin → Inbox.** That is the
    one path that creates the listing and sends D3 or D4. A person's record
    can only send someone back to the Inbox (§9.4).
13. **No ✦ anywhere** (website, app, emails, subject lines): it reads as
    another company's logo. Where a picture can go, use the gold star logo
    image (`web/public/Spiritpedia_Header_Symbol.png`; in emails the small
    copy `web/public/email/spiritpedia-star.png`, alt "Spiritpedia"); where
    it can't, nothing. The Official badge just says OFFICIAL.
14. **Email wording is final once approved:** change
    `docs/email-copy-2026-10-21.md` and `web/utils/emailTemplates.js` together,
    word for word.
15. **Reports as files** (owner, 31 Oct 2026): every report given to the
    owner is also saved as `docs/reports/YYYY-MM-DD-<job>.md`, and
    `docs/reports/latest.md` is a copy of the newest one.

---

## 3. Tech stack and how the pieces fit

| Layer | Technology |
| :--- | :--- |
| **App** | Flutter **3.47.7** / Dart **3.13.5** (pinned in `pubspec.yaml`). Riverpod 3 (no code generation), go_router, `supabase_flutter` 2.18, `firebase_core` + `firebase_messaging`, `flutter_secure_storage` (the session), `shared_preferences`, `geolocator` (approximate location), `webview_flutter` (the YouTube player), `cached_network_image`, `share_plus`, `url_launcher`, `flutter_native_splash`. iOS 15+, iPhone and iPad; Android 7+ (API 24, target 36), ready for Google Play (§10.15). iOS plugins come through Swift Package Manager: **there is no Podfile** |
| **Website** | Next.js **16.4** (App Router, Turbopack, `proxy.js` instead of middleware), React 19, Tailwind 4, `@supabase/supabase-js` 2, `resend`, `@next/third-parties` (GA4). Node 24 |
| **Hosting** | Vercel, team `eliteartists-projects`, project **`spiritpedia-e58y`** (see §4: there are two projects) |
| **Database and auth** | Supabase (Postgres 17, PostgREST, Supabase Auth with emailed 6-digit codes). **Live** and **dev** projects |
| **Push** | Firebase Cloud Messaging only, for both platforms. The website sends through FCM's HTTP v1 API with a service account (`web/utils/push.js`, no Admin SDK). iOS delivery uses an **APNs auth key** uploaded to each Firebase project |
| **Email** | Resend for every website email (`web/utils/email.js`, wording in `emailTemplates.js`, the discovery edition in `discoveryEmail.js`; §9.7); Supabase Auth's own SMTP for sign-in and change-email codes |
| **Analytics** | GA4 on the website, only after cookie consent. The app has no analytics SDK; Admin → Activity is first-party totals (§9.9) |
| **Places** | GeoNames towns of 5,000+ people, imported into the `places` table |
| **Affiliate** | Amazon Associates, five stores, tagged at render (§17.6) |

```
            ┌──────────── Flutter app (iPhone, iPad, Android) ───────────┐
            │  reads content with the anon key; writes the person's own  │
            │  rows with their session (RLS); everything else ↓          │
            └───────┬───────────────────────────────┬────────────────────┘
                    │ Supabase (anon key + session)  │ HTTPS + Bearer token
                    ▼                                ▼
   ┌──────────── Supabase ────────────┐   ┌──── www.spiritpedia.co (Vercel) ────┐
   │ Postgres + RLS + definer RPCs    │◄──│ Next.js pages + /api routes          │
   │ Auth (6-digit email codes)       │   │ service-role key, Resend, FCM, crons │
   │ Storage: practitioner-images     │   └───────────────┬──────────────────────┘
   └──────────────────────────────────┘                   │ FCM HTTP v1
                                                           ▼
                              Firebase Cloud Messaging → APNs → iPhone, iPad (FCM direct → Android)
```

- **Reads** come straight from Supabase with the anon key. RLS lets it read
  content and nothing personal.
- **A person's own rows** (profile, saves, reviews, interests, area, push
  preferences) are written with their own session, under RLS and
  field-protection triggers, or through `SECURITY DEFINER` RPCs that take the
  identity from `auth.uid()`.
- **Anything that needs the service-role key** (emails, push, account deletion,
  activity logging, admin) goes through a website API route, which identifies
  the caller from their `Authorization: Bearer <access token>`, never from the
  request body.

---

## 4. Key identifiers

None of these are secrets.

| What | Value |
| :--- | :--- |
| GitHub | `EliteArtists/spiritpedia`, branch `main` |
| Website | **https://www.spiritpedia.co**. `spiritpedia.co`, `spirit-pedia.com` and `www.spirit-pedia.com` all redirect to it |
| Vercel | Team `eliteartists-projects`. **`spiritpedia-e58y` serves the site** and holds every environment variable. A second project, `spiritpedia`, builds the same repo and serves only `spiritpedia.vercel.app`; nobody visits it, and setting a variable there changes nothing the public sees. Worth deleting once someone confirms nothing uses that URL. Root Directory must be **`web`**; Node 24 |
| Supabase live | `uzmvcgewxgvnybdhvsyx` (`https://uzmvcgewxgvnybdhvsyx.supabase.co`) |
| Supabase dev | `khtpbnofcavoerorajni` (free plan, so it can't use custom email templates) |
| Firebase live | `spiritpedia-ad62b` ("spiritpedia"), sender ID `203830486586` (`app/lib/core/firebase/options_prod.dart`). Apps: iOS `1:203830486586:ios:e3b35461988cb851bff703`, Android `1:203830486586:android:c56680173f62d577bff703` |
| Firebase dev | `spiritpedia-dev-5e4d5` ("spiritpedia-dev"), sender ID `905307569923` (`options_dev.dart`). Apps: iOS `…:ios:9240e7885291f083cbf336`, Android `…:android:72566319b896f083cbf336` |
| Firebase owner | **love@spiritpedia.co** (since 22 Oct 2026). The old projects under the Elite Artists Google account (`spiritpedia-d190c`, `spiritpedia-dev`) are no longer used by anything and can be deleted |
| Google Play | Developer account: **personal**, love@spiritpedia.co (identity verification in progress on 22 Oct 2026). Package `co.spiritpedia.app`. Upload key certificate SHA-256 `29:35:1F:3F:FB:79:F8:35:1B:2A:DD:21:9E:DA:A3:28:3D:F7:11:F7:14:EA:31:BE:D7:31:13:EE:87:D2:27:CE` |
| Apple | Team ID `KT2XV84345`. Bundle ID **`co.spiritpedia.app`** (tests: `co.spiritpedia.app.RunnerTests`). Android `applicationId` is also `co.spiritpedia.app` |
| APNs | `aps-environment` is `development` in `Runner.entitlements`; App Store export signs it as **production** (check every IPA, §12.5). The APNs auth key is uploaded in each Firebase project's Cloud Messaging settings |
| Email addresses | Transactional from `Spiritpedia <hello@accounts.spiritpedia.co>`; journey (outreach) emails from `love@spiritpedia.co`; reply-to `love@spiritpedia.co`; every send blind-copied to an archive Gmail inbox |
| Admin | `https://www.spiritpedia.co/admin`, password login (§9.4) |
| Amazon Associates | US `spiritpedia-20` (primary), UK `spiritpedia03-21`, CA `spiritpedia0d-20`, ES `spiritpedi093-21`, AU `spiritpedia-22` (§17.6) |
| Simulators used for tours | iPhone 18 Pro `049C050F-9F21-44FE-B91A-B77FA3DBFB72` (iOS 27.0); iPad Pro 13-inch (M5) `57392128-5E80-4596-B073-B91810411A87` (iOS 26.5) |
| Android emulator | `Pixel_8_API_34_-_Test_Device_Clean` (Android 14, Google Play image, arm64), in `~/.android/avd` |

---

## 5. Where secrets live (names only)

**Never print, paste or commit a value.**

| File / place | Holds | In git? |
| :--- | :--- | :--- |
| `web/.env.local` (points at **live**) | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_PASSWORD`, `ADMIN_NAME`, `RESEND_API_KEY`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `JOURNEY_TEST_EMAIL`, `CRON_SECRET`, `YOUTUBE_API_KEY` (YouTube Data API v3, Google Cloud project `spiritpedia-ad62b`; read by `scripts/` only, never by the site) | No (`.env*` in `web/.gitignore`) |
| `web/.env.development.local` (points at **dev**; `next dev` loads it over `.env.local`) | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` (the **dev** project `spiritpedia-dev-5e4d5`), `YOUTUBE_API_KEY` (the same key; scripts run with `--env dev` read it here) | No |
| Vercel → `spiritpedia-e58y` → Settings → Environment Variables | Everything the live site needs: the Supabase three, `ADMIN_PASSWORD`, `ADMIN_NAME`, `RESEND_API_KEY`, `CRON_SECRET`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `FIREBASE_PROJECT_ID` / `_CLIENT_EMAIL` / `_PRIVATE_KEY` (the **live** push service account lives only here), `AMAZON_TAG_US` / `_UK` / `_CA` / `_ES` / `_AU`, `RESEND_WEBHOOK_SECRET` (the Resend delivered/bounced webhook), and `DISCOVERY_EDITIONS` once switched on. **The source of truth for `CRON_SECRET`**: the copy in `web/.env.local` is stale | — |
| `app/config/dev.json` | `APP_ENV`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `API_BASE_URL` (dev; copy `dev.example.json`) | No (`app/.gitignore`) |
| `app/config/prod.json` | The same four (live) plus `AMAZON_TAG_US` / `_UK` / `_CA` / `_ES` / `_AU` | **Yes, on purpose**: only public values |
| `~/.secrets/spiritpedia/firebase/` on the development Mac (folder `700`, files `600`) | The two Firebase service-account keys: `live-spiritpedia-ad62b.json` (its values are in Vercel; not in any local env file) and `dev-spiritpedia-dev-5e4d5.json` (in `web/.env.development.local`) | No — outside the repo |
| `~/.secrets/spiritpedia/android/` on the development Mac (folder `700`, files `600`) | **The Google Play upload key**: `upload-keystore.jks` (alias `upload`, RSA 2048, valid 10,000 days) and `key.properties` (its passwords and path; `app/android/app/build.gradle.kts` reads it). **Back both up** (§12.8) | No — outside the repo |
| Firebase console (love@spiritpedia.co) | The APNs auth key (`.p8`, Key ID `83KR7QH76Q`, uploaded to both projects, development and production slots), and the service accounts behind `FIREBASE_*` | — |
| Supabase dashboard | Auth email templates and SMTP sender; the service-role key | — |

- **Email switches (not secrets, but they decide who gets emailed):**
  - `JOURNEY_TEST_EMAIL`: while set, every outreach journey email goes to that
    address instead of the practitioner. Set on Vercel on 21 Oct 2026; **no
    longer redirecting since 17 Nov 2026**: journey emails go to the listing's
    own address. Keep it set in local env files, so a local server can never
    email a practitioner.
  - `DISCOVERY_EDITIONS`: only the value `on` lets the daily job send personal
    discovery editions (§9.7a). Not set yet. To switch on: Vercel →
    `spiritpedia-e58y` → Settings → Environment Variables → add
    `DISCOVERY_EDITIONS` = `on` for Production → Deployments → ⋯ on the latest
    → Redeploy. The admin preview and test-send work without it.
  - `ACCOUNT_EMAILS_SINCE`: **dev testing only, never on Vercel.** Moves the
    date before which accounts get no Day 4, edition or late welcome
    (default `2026-10-22T00:00:00Z`, when `email_sends` records began).
- **`ADMIN_PASSWORD` is shared with live.** Never type it into a browser in a
  test; a script may read it from `web/.env.local` without printing it.
- `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY` and the `FIREBASE_*` keys have
  no `NEXT_PUBLIC_` prefix, deliberately: they must never reach a browser.
- **An old, benign leak:** `web/.env.local` was committed in two early commits
  (`90a3b95`, `e8f0d72`) and removed in `4b8735b`. It held only the public URL
  and anon key, both since changed. Secret scanners will flag the history; no
  rotation or history rewrite is needed.
- `legal-draft.md` (the working copy of the legal wording) is deliberately
  never committed.

---

## 6. Repository layout

```
spiritpedia/
├── README.md               this handover
├── docs/
│   ├── emails.md           every email the platform sends, when and to whom
│   ├── email-copy-2026-10-21.md  the approved wording (source of truth)
│   ├── admin-guide.md      how to run the admin (badges, approving, owners' content)
│   ├── google-play.md      every Play Console answer (data safety, rating, audience, closed test)
│   ├── content-audits/     one healer's research audit + ingestion plan each (§18)
│   └── image-fixes/        each broken-image fixing run's plan and applied log (§19)
├── scripts/ingest.mjs      ingestion: finds images, checks, inserts a healer's plan, dev or live (§18)
├── scripts/fix-images.mjs  the broken-image routine: plan, apply, roll back (§19)
├── scripts/lib/images.mjs  finding and testing images, shared by both
├── scripts/backfill-subjects.mjs  profile subjects from a listing's own content (3+ items; --apply, --rollback)
├── app/                    the Flutter app — see app/README.md
│   ├── lib/                main.dart, app.dart, router.dart, core/, data/, theme/, shared/, features/
│   ├── test/               318 tests (fakes in test/support/)
│   ├── integration_test/   search_typing_test.dart (tours go here temporarily, never committed)
│   ├── assets/safety/      symlink → web/shared/emotion-safety.json
│   ├── config/             dev.json (ignored), dev.example.json, prod.json
│   ├── docs/               personalisation.md, website-followups.md
│   ├── ios/  android/
│   └── pubspec.yaml        version 1.0.0+27
├── web/                    the Next.js site — run web commands from here
│   ├── app/                pages, /api routes, sitemap, robots
│   ├── components/         UI; components/admin/ for the dashboard
│   ├── utils/              Supabase clients, email, push, activity, listings, discovery editions… (+ *.test.mjs)
│   ├── public/             logos; public/email/spiritpedia-star.png is the emails' logo
│   ├── shared/             emotion-safety.json (+ .cases.json): the crisis phrases for web AND app
│   ├── proxy.js            the password gate on /admin
│   ├── scripts/            vercel-ignore-build.sh; generate-emotion-safety-cases.mjs
│   └── vercel.json         five cron schedules + the deploy-skip rule
└── supabase/
    ├── migrations/         0000 (schema baseline) … 0030, run by hand
    └── seed/               emotion_mappings.sql — the search vocabulary
```

There is no root `package.json`, no Supabase CLI project, no `CLAUDE.md`.

---

## 7. The database

### 7.1 Live and dev

| | Live | Dev |
| :--- | :--- | :--- |
| Project | `uzmvcgewxgvnybdhvsyx` | `khtpbnofcavoerorajni` |
| Used by | www.spiritpedia.co; `web/.env.local`; `app/config/prod.json` | `npm run dev` (`web/.env.development.local`); `app/config/dev.json` |
| Content | The real catalogue | A copy of the content tables (ids copied from live) |
| Plan | Paid (custom email templates) | Free (Supabase's default email templates) |

**`npm run dev` in `web/` uses dev**, because Next loads
`.env.development.local` over `.env.local`. Anything that reads `.env.local`
directly (a Node script, `next start`) is talking to **live**: treat it as
production.

Content (healers, books, videos, courses, free resources, publishers,
subjects) exists only in the databases and Supabase's own backups. The repo
holds the schema and the search vocabulary, not the content (§8.3).

### 7.2 Tables (37 in `public`, counted on live 22 Oct 2026)

**Content** — made in the dashboard before migrations existed; in `0000`.
Anyone can read; only the service role writes (migration `0007`).
- `healers`: every listing that isn't a publisher — people, channels, apps,
  organisations. Key columns: `healer_slug` (text, the public key), `name`,
  `bio`, `tier`, `entity_type`, `official`, `image_urls[3]`, `subject_slugs[]`,
  `availability_type`, `city`, `country`, `place_id`, `contact_email`, socials,
  `birth_year`/`death_year`.
- `books`, `videos`, `courses` (every paid offering, split by `product_type`:
  course, retreat, download, membership…), `free_resources` (`resource_type`).
- `subjects` (42), `publishers` (+ `contact_email`), `publisher_healers`
  (publisher ↔ author), `emotion_mappings` (emotion → weighted subjects).

**Each member's own** — owner-only under RLS unless noted.
- `user_profiles`: `user_type` (explorer / practitioner = "shares their
  work"), `verification_status`, `linked_healer_slug`, `linked_publisher_id`,
  `described_as`, `full_name`, `signup_platform` (web/app), application fields.
  A trigger pins the admin-controlled columns.
- `user_favourites`: saves (`content_type`, `content_slug` — always a slug since
  `0012`; `book_read` marks a book as read).
- `pending_user_types`: explorer/practitioner chosen before the code is typed.
- `reviews`: public when `status = 'approved'`.
- `user_interests` (More of `subjects`, Never show `hidden_subjects`),
  `user_preferences` (area `area_place_id`, `learning_enabled`).
- `push_tokens`, `notification_preferences`, `user_blocks`, `review_reports`
  (the reporter reads their own), `claim_requests`.
- `activity_events`, `subject_affinity`: opt-in learning data.
- `content_submissions` (0024): an owner's added or changed content waiting
  for the admin; the owner reads their own, every write is the service role.

**Reference:** `places` (GeoNames towns; public read).

**Service role only** (RLS on, no policies): `admin_notes`,
`healer_journeys`, `broken_images`, `account_deletions`, `notification_sends`,
`review_bans`, `activity_daily`, `subject_daily`, `search_misses`,
`content_removals` (0024), `email_sends` and `email_preferences` (0025),
`discovery_editions` (0026).

**Storage:** the public `practitioner-images` bucket. Each user can write and
delete only in their own `auth.uid()` folder.

### 7.3 Security conventions

- **RLS is on for every table.** A service-role-only table is "RLS on, no
  policies" and says so in its `COMMENT`.
- **New functions are granted to `anon` by default in Supabase.** Every
  function therefore starts with `REVOKE ALL ON FUNCTION … FROM PUBLIC, anon`
  and grants exactly who may call it: `authenticated`, or `service_role` only.
  The two read RPCs meant for signed-out visitors (`save_counts`,
  `nearest_place`) are granted to `anon` and `authenticated` on purpose.
- **Checked writes go through `SECURITY DEFINER` RPCs** with
  `SET search_path = public, pg_temp`. They take the identity from
  `auth.uid()`, and take an object (a review id), never a user id.
- **Protection triggers** (`user_profiles_protect_admin_fields`,
  `reviews_pin_author`) pin the columns admins control. They yield to roles
  other than `anon`/`authenticated` (that is how the service role moderates),
  and the profile trigger also yields to the transaction-local
  `app.claim_verified` flag that only the claim RPCs set.
- **Client inserts are shaped by policy:** a claim request can only be created
  as `pending`, with no proof fields.
- **Personal data is minimised:** no coordinates stored, no personal data in
  `account_deletions`, anonymous totals in their own tables, purge windows, and
  consent-triggered deletion of learned data.
- Migrations are idempotent (`IF NOT EXISTS`, `DROP … IF EXISTS` before
  `CREATE`), and most end with a read-only check `SELECT`.

---

## 8. Migrations

There is no migration runner. Each file is pasted into the Supabase SQL
editor **on dev first, then live**, by the project owner. Dev is checked with
throwaway users created through the Admin API (no email) and deleted
afterwards; live is checked read-only.

### 8.1 0012–0041 (all on dev and live)

**`0012_favourites_slugs`** — data only, in one transaction.
- Rewrites legacy `user_favourites.content_slug` values (numeric ids for books,
  videos, healers; UUIDs for courses and free resources) to the item's slug,
  so the website and app save the same thing.
- A converted row that would clash with the unique key is dropped and the
  original kept; rows matching nothing are left alone.
- Records `book_read` as a content type (a comment; there's no CHECK).

**`0013_account_deletions`**
- `account_deletions` (`deleted_at`, `source` website/app, `user_type`,
  `linked_healer_slug`, `kept_image_count`, `resolved_at`): a note, with **no
  personal data**, that an account with a claimed listing was deleted, so the
  admin Inbox can review the listing. Service role only.

**`0014_push_notifications`**
- `push_tokens` (`token` unique, `platform` ios/android, `app_version`,
  `last_seen_at`): the owner can read and delete; there's no insert policy.
- `register_push_token(p_token, p_platform, p_app_version)` — definer,
  signed-in only. Upserts on the token (a token held by another account moves
  to the caller) and keeps each account's 10 most recent tokens.
- `notification_preferences` (`general` default on, `iam_affirmations` default
  off and reserved): owner select/insert/update.
- `notification_sends` (`user_id`, `kind` = 'welcome', unique): the guard that
  sends the welcome push once per account. Service role only.

**`0015_review_moderation`** (App Store guideline 1.2)
- `review_reports`: reason (spam / offensive / harassment / misleading /
  other), note ≤500, a **snapshot** of the review as reported, status (open /
  resolved / dismissed). One report per reporter per review.
- `user_blocks` (blocker → blocked): the public reviews read policy now hides
  reviews by anyone the reader has blocked.
- `review_bans`: service role only; the reviews trigger refuses banned
  accounts.
- RPCs (definer, `authenticated`): `report_review(id, reason, note)` (not your
  own; a repeat returns NULL), `block_review_author(review_id)`,
  `review_posting_banned()`.

**`0016_save_counts`**
- `save_counts(type, slugs[])` — definer, callable signed out. Totals only,
  for books ("Want to Read" saves) and videos, at most 200 slugs. Feeds
  Spiritpedia Suggests.

**`0017_user_interests`**
- `user_interests` (`user_id` PK, `subjects[]` ≤100): owner-only; `anon` has no
  access. A row means "has chosen", even if empty.
- A trigger removes duplicates, sorts, and refuses any slug not in `subjects`
  (an array can't carry a foreign key).

**`0018_hidden_subjects`**
- Adds `hidden_subjects[]` (Never show) to the same row. The trigger checks
  both lists and refuses a subject that's in both.

**`0019_places_and_areas`**
- `places`: GeoNames towns of 5,000+ (`name`, `ascii_name`, `region`,
  `country_code`, `country`, `lat`/`lng` NUMERIC(7,4), `population`), public
  read. Data imported by hand from a `places.csv` that isn't in the repo.
- `healers.place_id`, set by trigger from `city` + `country` through
  `resolve_place()` (knows aliases like UK/England → GB; picks the most
  populous; since `0033` also villages and other spellings through
  `place_aliases`). The file ends with a backfill that must be re-run after an import.
- `user_preferences` (`area_place_id`): owner-only.
- `nearest_place(lat, lng)`: rounds to 2 decimal places, searches about 110 km,
  returns one town, stores nothing. Callable signed out.

**`0020_listings_and_claims`** (account types)
- `user_profiles.described_as` (practitioner, channel, podcast, app, publisher,
  organisation, not_sure — a hint for the admin) and `linked_publisher_id`
  (pinned by the protection trigger, which is redefined).
- `healers_entity_type_known` CHECK (individual, channel, app, organisation, or
  NULL); `healers.official` (admin-only); `publishers.contact_email`.
- `claim_publisher_profile(slug)`: matches on the publisher's contact email, or
  the email's own (non-free-mail) domain in `website_url`; then makes the
  profile an approved practitioner linked to the publisher.
- `claim_requests`: for someone whose email doesn't match a listing. Exactly
  one of `healer_slug` / `publisher_id`; `connection` text; status pending /
  approved / rejected / withdrawn; `proof` (listing_email / code / other),
  `proof_code`. The owner can only insert a bare pending request and read their
  own; deciding goes through the server. One pending request per user per
  listing.
- `healer_journeys` can now target a publisher (`publisher_id`; exactly one of
  the two).

**`0021_activity_learning`**
- `user_preferences.learning_enabled` (default **off**) and
  `learning_changed_at` (the consent timestamp, set by trigger);
  `user_profiles.signup_platform` (web/app).
- **Layer 1, the member's own:** `activity_events` and `subject_affinity`
  (score ≥0, 30-day half-life). Owner can read and delete. No search words
  stored. Switching learning off (or deleting the row) deletes both, by
  trigger.
- **Layer 2, anonymous totals** (service role only): `activity_daily`,
  `subject_daily`, `search_misses` (1–60 chars).
- `log_activity(platform, events, user)` — definer, **service role only**, the
  only writer. ≤50 events; allow-listed kinds and content types; ≤20 subjects,
  each checked; always adds to the totals; records a search miss only without
  '@' or a run of 3+ digits; writes per-user events and scores only if that
  member has learning on, skipping their Never show subjects. Weights: open 1,
  watch 2, save 4, unsave −4 (floor 0), share 3, review 3, pill/filter/search 1.
- `purge_activity()` (daily cron): events after 30 days, search misses after
  90, totals after 25 months.
- Dashboard reads, service role only: `activity_top`, `subject_rising`,
  `search_misses_top` (minimum 2), `signups_by_day`.

**`0022_closed_publisher_accounts`** (17 Oct 2026)
- `account_deletions.linked_publisher_id` (→ `publishers`, ON DELETE SET NULL),
  so deleting an account that managed a publisher flags that listing for
  review, as a healer listing already was. Still no personal data.

**`0023_badges_and_official_reviews`** (18 Oct 2026)
- `healers.verified`, `publishers.verified` and `healers.official` now set
  themselves: `refresh_listing_badges()` (definer; reads `auth.users` for the
  love@spiritpedia.co account) recomputes them, run by a statement trigger on
  `user_profiles` (insert, delete, and updates of `linked_healer_slug`,
  `linked_publisher_id`, `verification_status`). Verified = an approved
  account is linked; Official = that account is love@spiritpedia.co. The
  `listings_pin_badges` triggers keep every other write (the admin's included)
  from changing them.
- `publishers.tier` (`superhero`/`luminary`/`local_hero`, default
  `local_hero`); Hay House and Sounds True start as `superhero`.
- `reviews.author_official`: set by `reviews_pin_author` from the author's
  linked listing's `official`, frozen after. An Official review is always
  named "Spiritpedia"; anyone else whose name contains "spiritpedia"
  (`review_name_reserved()`, ignoring case and punctuation) is saved with no
  name.
- The Spiritpedia listing becomes a Channel with https links.

**`0024_content_submissions`** (20 Oct 2026). Owners manage their own content (§9.5a).
- `content_submissions`: what a verified owner added (`kind` `new`) or changed
  (`edit`, with `target_id`), waiting for the admin. `fields` holds the
  proposed values in the target table's column names; `suggested_subjects`
  (≤5); `notes`; `image_path` (in the holding bucket); `author_pending` for a
  publisher's book by an author not on Spiritpedia yet. One pending edit per
  item (partial unique index). RLS: the owner reads their own; **every write
  is the service role** (the website's routes check ownership). Decided rows
  deleted after 12 months.
- `content_removals`: who removed what and when, with its link, and how many
  reviews and saves went with it. Service role only. Ingestion checks it.
- `remove_owned_content(type, id, user, name)` (definer, service role only):
  in one transaction deletes the item, its `reviews` and `user_favourites`
  (by type and slug), its `broken_images` row, withdraws any pending edit to
  it, and writes the removal.
- Storage bucket `content-submissions`: **private**, no policies, 5 MB, JPEG,
  PNG or WebP. Uploads go through `/api/content/image`; an approved image is
  copied to `practitioner-images/content/` (public) and the held copy deleted.

**`0025_email_journeys`** (21 Oct 2026). The approved emails (§9.7).
- `healer_journeys.email_6_sent_at`, `email_7_sent_at`, `email_8_sent_at`: the
  outreach journey is eight emails (days 0, 21, 42, 63, 84, 105, 126, 147).
  New stop reasons `suppressed` (Resend lists the address as bounced or
  complained) and `sequence_complete`; a journey that ended `asked_to_stop`,
  `removal_requested` or `suppressed` is never started again for that listing.
- `email_sends (kind, ref, sent_at)`, primary key `(kind, ref)`: "this email
  has gone", once per thing it is about. The website inserts the row before
  sending (the key is the lock against two racing requests) and deletes it if
  the send fails (`web/utils/emailOnce.js`). No addresses. Kinds include
  `explorer_welcome`, `practitioner_welcome`, `explorer_day4`,
  `application_received`, `claim_request_received`, `claim_approved`,
  `ownership_check`. Service role only.
- `email_preferences (user_id, unsubscribed_at, unsubscribe_token, created_at)`:
  an account's unsubscribe from Day 4 and discovery emails, and the
  unguessable token in the link that works without signing in. Deleted with
  the account. Service role only.
- Decline reasons are deliberately **not** stored: the admin types them and
  they go in the email (and its archive copy).

**`0026_discovery_editions`** (21 Oct 2026). Personal discovery editions (§9.7a).
- `discovery_editions`: one row per edition built for a person: `edition_number`
  (1 = Day 10), `status` (`sent`, `skipped`, `failed`, `test`),
  `status_reason`, `picks` (references to what was picked, with its section,
  subject, source and "why" line, never the content or HTML), `dropped`
  (sections left out and why), `sent_at`, `view_token` and `view_expires_at`
  ("View this edition online", 30 days).
- A unique index allows one **sent** edition n per person (the send lock); an
  index by person and time serves the repeat rules and the future monthly
  cadence. Picks whose source is activity learning are never shown to the
  team. Service role only; deleted with the account; rows older than 12
  months are deleted by the daily purge.

**`0027_book_co_authors`** (24 Oct 2026). Co-written books (§17.5).
- `books.co_healer_slugs` (text array, default empty): the co-authors' healer
  slugs. `healer_slug` stays the main author. A CHECK keeps the main author
  out of the list; a GIN index serves "books where this healer is a
  co-author".
- No policy changes: content stays read-only for everyone but the service
  role (`0007` covers every column).

**`0028_broken_image_checks`** (27 Oct 2026). The broken-image check, round
two (§17.8).
- `broken_images` may hold `videos` rows, and gains `problem`: `broken` (the
  default, every earlier row), `placeholder` (loads, but is a stand-in such as
  Goodreads' `no-cover.png`; soft, so left out of the Inbox badge) or
  `video_removed` (YouTube no longer has the video).
- `broken_image_runs`: one row per scheduled run (when, which shard, how many
  checked, skipped, cleared, any error) for the Inbox status line. Runs older
  than 60 days are deleted by the check itself.
- Both tables are service role only (RLS on, no policy). Nothing is loosened.

**`0029_schools`** (30 Oct 2026). Schools as a kind of listing (§17.11).
- `healers.entity_type` may be `school`; `healers.founded_year` (integer,
  NULL for people) gives "Founded 2008".
- `school_teachers` (`school_id`, `teacher_id`, both healers, `role` founder
  or instructor, unique pair, never itself): which teachers teach where. A
  teacher may belong to several schools. Public read, service role writes
  (like every content table since `0007`). Nothing is loosened.

**`0030_hub_teachers`** (30 Oct 2026). Teacher links for Organisations too
(§17.11), so `school_teachers` is renamed for what it is: `hub_teachers`,
with `school_id` → `hub_id`, and its keys, index and policy renamed to match
(`hub_teachers_hub_id_fkey`, `hub_teachers_teacher_id_fkey`, which the
website embeds through). Rows, grants and the public-read policy unchanged.
Safe to run again. On live, push the website straight after running it: until
then the old code asks for `school_teachers` and teacher lines are missing.

**`0031_shared_offering_links`** (1 Nov 2026; on dev and live 2 Nov). The
unique offering URL across the whole table (`courses_url_unique`) became one
per listing (`courses_url_healer_unique`, `course_url, healer_id`), so the
same offering can sit on every teacher who leads it (§18.4).

**`0032_push_package`** (3 Nov 2026; for app 1.0.1, owner to run dev then
live). The push notification package (§9.11, §10.11):
- `notification_preferences.discoveries` (default **off**); `general` is now
  Account updates (builds 24–27, which write `general`, keep working).
- `push_state` (per account: `utc_offset_minutes`, `last_opened_at`,
  `first_visit_at`), written only by `note_app_open(p_utc_offset_minutes)`
  and `note_first_visit()` (definer, signed-in, caller's own row); the member
  may read their own row.
- `push_sends` (kind, category `discovery`/`account`, `refs` — references,
  never text — status `queued`/`sent`/`failed`/`skipped`, `payload` and
  `send_after` while queued): the weekly limit, repeat rules, once-only
  welcome (unique partial index) and the quiet-hours queue. Service role only.
No existing policy loosened. Safe to run again. Then, on live only,
`supabase/scheduled/push-hourly.sql` (pg_cron + pg_net, the secret in Vault)
calls `/api/cron/push` at five past every hour.

**`0033_place_aliases`** (3 Nov 2026, the location audit; run by the owner
on dev and live the same day, live check row 45, 342, 340). A listing's published town now finds its place (Near You):
- `place_aliases` (`name`, `country_code`, `region` or `''`, `place_id`,
  `note`): a name stored on listings that isn't a town in `places` → the
  place it means. A village under 5,000 people points at the nearest town of
  5,000+ in the same country (Woodacre → Fairfax, Big Sur → Monterey); another
  spelling at the town itself (New York → New York City, Koh Phangan → Ko Pha
  Ngan). The listing keeps its own town; only `place_id` uses the alias.
  Public read, read-only, like `places`. Seeded with the 45 the audit needed.
- `resolve_place()`: "St"/"St." also tried as "Saint", dots ignored, a
  leading "The" ignored in country names, any country name or code `places`
  knows ("Netherlands"); then the aliases. Existing matches are unchanged.
- Backfill of every listing's `place_id`; check row: aliases, listings with
  a town, of those with a place.
A new village is added as a row (SQL editor, dev then live; the nearest
5,000+ town in the same country, within 110 km). The ingest says when one is
needed (§18.4).

**`0034_place_aliases_uk_europe`** (3 Nov 2026, Sprint A; run by the owner
on dev and live the same day, check rows 53, 366, 2 and 53, 342, 2). 8 more aliases for the sprint's bases:
Cologne → Köln, St. Gallen / St Gallen → Sankt Gallen, Thénac / Thenac →
Bergerac (Plum Village), Findhorn → Forres, Cubjac → Trélissac, Minsterley →
Bayston Hill. Then a backfill of listings with a town and no place. Check
row: aliases (53), listings with a town, of those still without a place.

**`0035_place_aliases_bakewell`** (3 Nov 2026, Sprint A2; run by the owner
on dev and live the same day). One alias: Bakewell → Matlock (12 km).
Backfill and check row as in 0034 (aliases 54).

**`0036_place_aliases_serpentine`** (3 Nov 2026, Sprint B; run by the owner
on dev and live on 4 Nov 2026). One alias: Serpentine, Western
Australia (Bodhinyana Monastery) → Baldivis (15 km). Check row aliases 55.

**`0037_place_aliases_hubs_sprint_2`** (4 Nov 2026, hubs sprint 2). Three aliases: Mansons Landing, Cortes Island (Hollyhock) → Campbell
River (20 km); Nellysford, Virginia → Waynesboro (20 km); New Hope,
Pennsylvania → Doylestown (16 km). Run by the owner on dev (58, 438, 2) and
live (58, 425, 2) on 4 Nov 2026.

**`0038_place_aliases_pipelines_sprint_1`** (4 Nov 2026, pipelines sprint 1;
run by the owner on dev (69, 497, 2) and live (69, 439, 2) on 5 Nov 2026). Eleven aliases: Nevada City → Grass Valley, Kilauea → Wailua
Homesteads, Lewes → Georgetown, Forestville → Sebastopol, Clonakilty →
Bandon, Tzur Hadassa → Qiryat Ye'arim, Avalon Beach → Newport,
Castell'Azzara → Abbadia San Salvatore, Hewitt → West Milford, Laakdal →
Vorst, Upper Bhattu → Jogindarnagar. Check row: dev 69, 497, 2; live 69, 439,
2 (until the sprint goes live).

**`0039_contact_sources`** (5 Nov 2026, email pass; run by the
owner on dev and live, 2, 220 on both). Adds
`healers.contact_email_source` (the page where the email is published) and
`healers.contact_form_url` (the fallback when none is). No policy changes.
Check row: 2 new columns; 220 living listings without an email on both
before the pass is applied (167 after). Admin → Content's "No email" filter
reads `contact_form_url`, so `web/` isn't pushed before 0039 is on live.

**`0040_place_aliases_pipelines_sprint_2`** (5 Nov 2026, pipelines sprint 2;
run by the owner on dev (85, 540, 2) and live (85, 494, 2) on 6 Nov 2026). Sixteen aliases: Slippery Rock → Grove City, Kauai → Lihue,
Maui → Kahului, Redding Ridge → Bethel, Mount Shasta → Yreka, Bay Area → San
Francisco, La Crescenta → La Crescenta-Montrose, Hatfield → Northampton, Salt
Springs → Palatka, Saylorsburg → Bangor, Malmsbury → Kyneton, Ancient
Epidavros → Náfplio, Culross → Bo'ness, Oy-Mittelberg → Durach, Tzofar →
Mitzpe Ramon, Beatenberg → Unterseen. Check row: dev 85, 540, 2; live 85,
494, 2 (until the sprint went live; 85, 541, 2 on both after it).

**`0041_place_aliases_pipelines_sprint_3`** (6 Nov 2026, pipelines sprint 3;
run by the owner on dev (92, 605, 2) and live (92, 541, 2) on 6 Nov 2026). Seven aliases: Yorkville → Cloverdale, Whidbey Island → Oak
Harbor, Vashon Island → Vashon, Jemez Springs → Los Alamos, Point Reyes
Station → Novato, Stonington (Maine) → Rockland, Marçay → Chinon. Check row:
dev 92, 605, 2; live 92, 541, 2 (until the sprint went live; 92, 605, 2 on both after it).

**`0042_place_aliases_night_sprint`** (10 Nov 2026, night sprint of 9–10 Nov;
run by the owner on dev and live on 10 Nov 2026, aliases 103 on both). Eleven aliases: Lakemont
→ Toccoa, Shipman → Stuarts Draft, Faber → Crozet, Pagosa Springs → Durango,
Garrison (NY) → West Point, Gualala → Cloverdale, Sonora (CA) → Oakdale,
Prather → Clovis, Haiku (HI) → Haʻikū, Sutton (Quebec) → Cowansville, the
Berkshires → Pittsfield. Check row: aliases 103; without_place should be 2 on
dev (MaryBeth Hyland's Salmon and Beth Bradford's Sussex County, both older).

### 8.2 0000–0011

| File | What |
| :--- | :--- |
| `0000_production_baseline` | `pg_dump --schema-only` of live `public` on 9 Oct 2026, plus the `practitioner-images` bucket and policies. **For an empty project only**: it's plain `CREATE TABLE` and stops at the first existing table |
| `0001_user_profiles` | Profiles, RLS, the field-protection trigger |
| `0002_user_favourites` | Saves, unique on (user, type, slug) |
| `0003_claim_healer_profile` | The claim RPC (email or domain match); the trigger respects `app.claim_verified` and the service role |
| `0004_pending_user_types` | The explorer/practitioner choice across the verification gap, keyed by email |
| `0005_admin_notes` | Internal notes; RLS on, no policies |
| `0006_lock_down_content_writes` | **Superseded**: dropped policies by guessed names and did nothing |
| `0007_force_content_read_only` | Drops every policy on the 8 content tables by its real name and recreates public read only |
| `0008_reviews` | Reviews, RLS, the trigger that pins `status`/`author_healer_slug` (amended to yield to the service role) |
| `0009_healer_journeys` | The claim-outreach sequence; partial unique index so stopped journeys remain |
| `0010_broken_images` | The image-audit queue (amended to allow `healers`) |
| `0011_emotion_vocabulary` | 43 hand-added emotion rows; `ON CONFLICT … DO UPDATE SET weight`, so re-running resets their weights |

### 8.3 Rebuilding a database from the repo

In a new, empty project: `0000_production_baseline.sql`, then
`supabase/seed/emotion_mappings.sql` (3,531 rows / 701 emotions / 42 subjects),
then `0012`–`0022` in order, then import `places` from GeoNames and re-run the
`healers.place_id` backfill at the end of `0019`. `0001`–`0011` are already in
the baseline (harmless to re-run). The content rows are **not** in the repo: a
periodic `pg_dump --data-only` of the content tables to private storage (not
git) is an open item.

**Safe to re-run:** `0001`–`0022` (idempotent; `0011` resets its 43 weights),
the seed. **Never** run `0000` against an existing database.

---

## 9. The website

`web/`, Next.js 16 App Router. The homepage and content pages are server
components reading Supabase with the anonymous, **stateless** client
(`utils/supabase.js`). Anything about the visitor happens in the browser with
`utils/supabaseAuth.js`, because the session lives in `localStorage`
(`spiritpedia-auth`) and the server can't see it: protected pages mount, ask,
then redirect. `utils/supabaseAdmin.js` is the service role, server only.

### 9.1 Pages

| Path | What |
| :--- | :--- |
| `/` | Homepage: masthead, emotional search, sticky subject pills, then **Videos** and **Discover** tabs (§17.3). `?subject=` narrows every shelf |
| `/subject/[slug]` | Everything tagged with a subject; one video shelf per teacher (ISR, hourly) |
| `/healers/[slug]` | A listing: portraits, bio, socials, contact, offerings. "OFFICIAL" when `healers.official` |
| `/publishers/[slug]` | A publishing house: bio, authors, one book shelf per author |
| `/books/[slug]` · `/videos/[slug]` · `/offerings/[slug]` · `/free-resources/[slug]` | Detail pages, with reviews |
| `/library` | My Library (saves, by subject) |
| `/privacy` · `/terms` · `/affiliate-disclosure` | Legal pages (Privacy and Terms dated 17 October 2026) |
| `/auth/signup` | Email in, 6-digit code out. Sign-in and sign-up are one action. `?as=practitioner&claim=<slug>` carries an outreach claim link through sign-up |
| `/auth/verify` | Six code boxes; also where a magic link lands |
| `/auth/practitioner-setup` | One application form for everyone who shares their work; "What best describes you?" is an optional hint |
| `/auth/claim` | Offered when the email matches a listing (healer or publisher). `?slug=` is the outreach claim link: signed out it goes through sign-up and comes back (the slug waits in `sessionStorage` `pendingClaim`); a matching email claims at once (D7), any other is offered "ask us to check" |
| `/auth/claim-request` | "Request to claim it" when it doesn't match |
| `/auth/pending` | After an application |
| `/account` | Account centre; becomes the Practitioner or Publisher dashboard when approved; the learning switch; the **Discovery emails** switch (explorers who never applied); Delete account |
| `/unsubscribe` | `?token=`: asks before unsubscribing (mail scanners open links), then stops Day 4 and discovery emails. noindex |
| `/email-preferences` | `?token=`: "Change what I receive" from an email, discovery emails on or off, no sign-in. noindex |
| `/editions/[token]` | "View this edition online": the edition redrawn from its picks for 30 days, with no name and no unsubscribe or preferences links; afterwards "This edition has ended". noindex (a route handler, not a page) |
| `/admin/*` | The admin (§9.4) |
| `sitemap.xml` · `sitemaps/[piece]` · `robots.txt` | An index of pieces of at most 5,000 addresses, each rebuilt hourly; read with an `id` tiebreaker |

### 9.2 API routes

Auth: **Bearer** = the user's Supabase access token, verified with Supabase;
**Admin** = the admin cookie, re-checked in each route (`/api` is outside
`proxy.js`); **Cron** = `CRON_SECRET`.

| Route | Auth | What |
| :--- | :--- | :--- |
| `POST /api/activity` | Public, Bearer optional | Activity batch `{platform, events}` (≤32 KB) → `cleanBatch()` → RPC `log_activity` (§9.9) |
| `POST /api/account/delete` | Bearer | `{confirm:'DELETE', source}` → `utils/deleteAccountAndTell.js` → `utils/deleteAccount.js`: reads the address, deletes the auth user (cascades), their photos, notes a claimed listing (healer, or publisher since `0022`) in `account_deletions`, clears the account's `email_sends` rows, then sends D13 |
| `GET`/`PUT /api/account/email-preferences` | Bearer | The Discovery emails switch on the account page (website and app): `{on}` |
| `POST /api/pending-user-type` | Public (pre-auth) | Records explorer/practitioner against an email |
| `GET`/`PATCH /api/practitioner/profile` | Bearer | An approved practitioner's own listing and content; allow-listed fields only (`contact_email` and `tier` excluded) |
| `GET`/`PATCH /api/publisher/profile` | Bearer | A publisher's own row; `description` and `website_url` only |
| `GET`/`POST /api/content` | Bearer | A verified owner's content (`?as=healer\|publisher`): live items, waiting and turned-down submissions; POST `submit` (new or edit), `resubmit`, `withdraw`, `remove` (immediate, via `remove_owned_content`), `youtube_title` (YouTube oEmbed) (0024) |
| `POST /api/content/image` | Bearer | An image for a submission, checked by its first bytes, into the private `content-submissions` bucket under the owner's folder |
| `POST /api/profile/resubmit` | Bearer | The practitioner form is sent (first time, or a rejected applicant again): pending, and D2 once per application |
| `POST /api/email/explorer-welcome` | Bearer | B1, once per account (`email_sends`), app or website version by `platform`; and the welcome push |
| `POST /api/email/practitioner-welcome` | Bearer | D1, once per account. Held while the email matches a listing (`claim_first`); `afterClaim` releases it when the claim isn't taken |
| `POST /api/email/claim-approved` | Bearer | D7 after an instant email-match claim on `/auth/claim` (instead of D1), once per account and listing |
| `POST /api/email/claim-request-received` | Bearer | D5, for the caller's own claim request, once |
| `POST /api/email/review-received` | Bearer | D9, for a new review only |
| `POST /api/email/review-reported` | Bearer | D12 to love@ about a report (the app calls it) |
| `POST /api/email/unsubscribe` | Public, token | `?token=`: the one-click unsubscribe (RFC 8058) that mail clients POST; a GET redirects to `/unsubscribe` |
| `POST /api/email/preferences` | Public, token | `{token, on?}`: reads or sets discovery emails for `/email-preferences` |
| `POST /api/push/welcome` | Bearer | The first notification, once per account |
| `POST /api/admin/login` · `logout` | Public · Admin | The admin cookie (24 h, httpOnly) |
| `GET /api/admin/overview` | Admin | Counts and the Inbox queue |
| `GET /api/admin/activity` | Admin | Admin → Activity totals |
| `POST /api/admin/practitioner` | Admin | **The only way to approve or decline an application.** Approve creates a `healers` row (or creates/links a `publishers` row) and sends D3; an account already linked gets D7. Reject needs a reason, sends D4 and makes the account an explorer |
| `POST /api/admin/claim-request` | Admin | Make a `SPIRITPEDIA-XXXXXX` code; `ownership_check` (D6 to the listing's published address, once); approve (links the listing, stops any journey, D7) or reject with a reason (D8) |
| `GET`/`POST /api/admin/submissions` | Admin | Owners' content (0024): the waiting list and removals; one with its live row, duplicate, removal and link checks; approve (inserts, or applies only the changed columns of an edit; publishes the image) or reject with a reason. Emails the owner. `?removed=&type=` for ingestion |
| `GET`/`PATCH`/`DELETE /api/admin/person` | Admin | A person's record; PATCH edits allow-listed fields and can set `verification_status` only to `pending` (back to the Inbox; approving here is refused); DELETE removes the account and sends D13 unless `notify: false` |
| `GET`/`POST /api/admin/discoveries` | Admin | A person's next discovery edition as it would go today (learning picks masked) and their send log; POST `test` sends it to love@ only, "[Test]" in the subject |
| `GET`/`POST /api/admin/notes` | Admin | Internal notes (`ADMIN_NAME` as author) |
| `GET`/`PATCH /api/admin/reviews` | Admin | Moderation queue; PATCH emails the reviewer (D10, or D11 with the required reason) only when the status actually changes. Re-reads the row and answers 409 if it didn't |
| `GET`/`PATCH /api/admin/review-reports` | Admin | Reports: take down (`reject_review`, reason required, D11), ban/unban (no emails), resolve, dismiss |
| `PATCH /api/admin/account-deletions` | Admin | Mark a closed-account item resolved |
| `POST /api/admin/journey/start` · `GET`/`PATCH /api/admin/journey/[healer_slug]` | Admin | Start (individuals only; sends C1; refused after a never-again stop), read, stop (with a reason) or resume an outreach journey |
| `POST /api/admin/write` | Admin | Generic insert/update/delete on an allow-list of content tables (the content editor and ingestion) |
| `POST /api/admin/push-test` | Admin | Sends a test push to an account by email |
| `GET /api/cron/*` | Cron | The five scheduled jobs (§9.10) |

### 9.3 Sign-in and sessions

- **Email code only** — no passwords, no social sign-in. `signInWithOtp`
  with `shouldCreateUser: true` (the response never reveals whether the address
  had an account), then `verifyOtp({ type: 'email' })`. The code length is
  Supabase's "Email OTP Length" setting.
- **`components/AuthSync.jsx`**, mounted in the root layout, does the
  first-session work whenever a session appears (verify page, magic link or a
  returning visit): merges saves into `user_favourites`, `ensureProfile`, makes
  a save waiting on sign-in, syncs the area, and writes each heart through to
  the account.
- **`ensureProfile`** (`utils/onboarding.js`) upserts `user_profiles` with
  `ON CONFLICT DO NOTHING` and `.select()`: only the caller that actually
  created the row gets it back and sends the welcome, so two racing callers
  send one email. It sets `signup_platform: 'web'`, and upgrades explorer →
  practitioner (never down).
- **The explorer/practitioner choice** crosses the verification gap in
  `pending_user_types` (keyed by email, so it survives a magic link on another
  device), written through `/api/pending-user-type`; the daily
  `pending-signups` cron deletes rows older than 24 hours.
- **A refused session never loops** (`utils/sessionCheck.js`, 17 Oct 2026).
  `getUser()` classifies Supabase's answer: refused (`bad_jwt`,
  `user_not_found`, `session_not_found`, 400/401/403/404…) clears the saved
  session in this browser (`signOut({scope:'local'})`) so every page agrees the
  visitor is signed out; unreachable (offline, 5xx) keeps it, and `/account`
  shows **Try again** instead of redirecting. Before this, `/account` (asks
  Supabase) and `/auth/signup` (reads the saved copy) bounced a stale session
  back and forth for ever. Tested in `utils/sessionCheck.test.mjs`.

### 9.4 Admin

`/admin`, behind `proxy.js`: the cookie `spiritpedia-admin-session` must equal
SHA-256 of `spiritpedia-admin::<ADMIN_PASSWORD>`. With `ADMIN_PASSWORD` unset,
access is always denied. Needs `SUPABASE_SERVICE_ROLE_KEY` and `ADMIN_NAME`;
without them the data sections say why rather than showing an empty list.

| Section | What |
| :--- | :--- |
| **Inbox** (`/admin`) | One queue: applications, claim requests, reported reviews, pending reviews, broken images, closed accounts (a healer listing opens its editor; a publisher opens Ingestion on that publisher, since `0022`). A two-pane reviewer: pick the tier and the kind of listing (pre-filled from `described_as`), approve or reject (a reason box: the reason goes in the email), handle claim requests ("Send ownership check", approve, reject with a reason). **Applications are approved and declined here only** |
| **People** | Practitioners and Explorers; a record with Profile, Content, **Discoveries** (the next edition's preview with learning picks masked, what was left out and why, "Test-send to love@", the send log) and Admin Notes; edit; **Send back to the Inbox** (the record cannot approve or decline: setting "approved" there once left an account approved with no listing and no D3, 22 Oct 2026); delete (removes the `auth.users` row; everything personal cascades; "Send confirmation" ticked by default sends D13) |
| **Content** | The directory of every listing, and a record editor (`/admin/content/[healer_slug]`) for the listing and all six content types, with the Outreach card (start, stop with a reason, resume; which of the eight emails went when) |
| **Claims** | The record of claimed listings |
| **Reviews** | Pending / Approved / Rejected; approve or reject (with a reason) emails the reviewer |
| **Reports** (`/admin/flags`) | Reported reviews: the snapshot beside the current text, reason, reporter, age (red after 24 h, as the Terms promise). Take down (with a reason; D11), ban the reviewer (takes all their reviews down, no emails), dismiss, resolve, lift ban |
| **Activity** | Totals only, never one person (§9.9). `/admin/analytics` redirects here |
| **Ingestion** | The content ingestion form (YouTube id and Amazon ASIN parsing, duplicate guards) |
| Messages · Mailshots · Settings | Placeholders |

`PractitionersTab` and `AccountsTab` in `components/admin/AdminLiveTabs.jsx`
are dead code.

### 9.5 Account types, listings and claims

- **One sign-up for everyone who shares their work.** `user_type` is
  `explorer` or `practitioner` ("shares their work"). What kind of listing it
  becomes is decided by the admin at approval: a `healers` row with
  `entity_type` individual / channel / app / organisation, or a `publishers`
  row (`linked_publisher_id`). The applicant's "What best describes you?"
  (`described_as`) only pre-fills that choice.
- **Claims** are matched against every listing, healers and publishers alike
  (`utils/onboarding.js` → `findClaimableListing`; `utils/listings.js` →
  `chooseClaim`, where more than one match means no automatic claim). A match
  calls `claim_healer_profile()` or `claim_publisher_profile()`, the only
  browser paths to the pinned columns.
- **No match → "Request to claim it"** (`claim_requests`). The admin decides in
  the Inbox: first by emailing the listing's published address, else by a
  `SPIRITPEDIA-XXXXXX` code the claimant posts on their channel or site.
  Approving links the listing and stops any outreach journey. The claimant
  gets D5 when they ask, the listing's own address can be sent D6, and the
  claimant is emailed the decision (D7, or D8 with the reason; §9.7). The
  Inbox says whether each email went.
- **The outreach claim link** (`/auth/claim?slug=`) survives sign-up (§9.1).
- **Dashboards at `/account`:** `PractitionerDashboard` (profile, content,
  photo uploads to their own storage folder) and `PublisherDashboard`. Both
  manage content through `OwnContent` (§9.5a).
- **"OFFICIAL"**: `healers.official`, Spiritpedia's own listing. Shown instead
  of a tier, first among channels; set automatically for the listing linked to
  love@spiritpedia.co (0023). The badge is the word OFFICIAL, no symbol.
- Platforms (channel, app, organisation) are kept out of Practitioners Near
  You (`isPlatform`).
- **"Account type"** (website `/account` and the app's My Account) is the
  type set at approval, never the sign-up wording: Explorer; **Practitioner
  (awaiting approval)** until approved (or approved with no listing linked
  yet); then **Practitioner**, **Channel**, **App**, **Organisation** (from
  the linked listing's `entity_type`) or **Publisher** (`linked_publisher_id`).
  A declined applicant reads Explorer (their `user_type` reverts). One rule on
  both platforms: `web/utils/accountType.js` and `AccountProfile.typeLabel`
  in the app (from 22 Oct 2026; before, the website said "Sharing my work"
  and the app "Practitioner" for every practitioner). Approved accounts see
  the dashboard, whose header reads "Signed in as … · Channel".

### 9.5a Owners' own content (0024)

- **Who:** an approved account linked to its listing (Verified). A practitioner,
  channel, app or organisation manages everything on its listing; a publisher
  adds books for one of its linked authors (or "Author not on Spiritpedia
  yet", named in the notes) and manages only the books it added.
- **Add** (video, book, course, retreat, membership, free resource) and **edit**
  wait for the admin; the live row is untouched until approval, and approving
  an edit applies only the columns that changed. **Remove** is immediate, with
  the item's reviews and saves.
- **Rules** (`utils/contentSubmissions.js`, shared by both sides and tested):
  https links only, never made up; YouTube links stored as the standard watch
  link, the title filled in from YouTube; Amazon product links on a store
  `utils/affiliate.js` knows, stored without any tag; 1–5 subjects from the
  list; retreats need dates; duplicates refused against live items and
  waiting submissions; 20 waiting per account. An edit isn't blocked by
  something already live that today's rules wouldn't accept, unless they
  change it.
- **Images:** upload only, held privately until approved (§8.1, 0024).
- **Admin:** Inbox → Content, or "From owners" (`/admin/submissions`), which
  also lists removals. The review page (`/admin/submissions/[id]`) has the
  editable form, the real card as a preview, and the checks. `docs/admin-guide.md`.
- **The app** has no content editing; its account page links to the website.

### 9.6 Reviews and moderation

- On books, videos, offerings and free resources. **Nothing is public until
  approved** — enforced by the read policy (`status = 'approved'`), not the UI.
- The `reviews_pin_author` trigger forces `status = 'pending'`, derives
  `author_healer_slug` from the author's own profile, freezes them on update,
  refuses banned accounts, and yields to the service role so moderators can
  approve. A second submission upserts on (user, type, slug): an edit.
- **Official reviews (0023):** from the love@spiritpedia.co account, the
  trigger sets `author_official` and the name "Spiritpedia"; both pages show
  **Spiritpedia OFFICIAL**. The name is reserved for everyone else (the
  forms say so; the database saves such a review with no name).
- **Report and block exist in the app only** ("⋯" on each review); the website
  has no report/block button yet (§16). Every report emails love@ at once.

### 9.7 Emails

Every website email goes through `utils/email.js` (Resend). The full
inventory (trigger, recipient, rules for each) is **`docs/emails.md`**; the
approved wording is **`docs/email-copy-2026-10-21.md`** (final: change it
there and in `utils/emailTemplates.js` together, word for word).

- **From** `Spiritpedia <hello@accounts.spiritpedia.co>` (the outreach journey:
  `Ross at Spiritpedia <love@spiritpedia.co>`, in "I", signed "Ross", since 18 Nov 2026), **reply-to** love@, every email **blind-copied** to
  the `spiritpedialove@gmail.com` archive (the only record of a decline reason).
- **Built from** `utils/emailParts.js`: "Hi {first name}," or "Hello," with no
  name; three sign-offs (the team "With love, / The Spiritpedia team"; the
  Guiding Star "Your Guiding Star / and the Spiritpedia Constellation"; plain);
  buttons; escaping; links always `https://www.spiritpedia.co`; `LOGO_URL`, the
  gold star logo for any email that shows a picture. **No ✦** in subjects,
  text or sign-offs (§2).
- **Once only:** `utils/emailOnce.js` (`sendOnce`, `sentAt`, `forgetSent`)
  claims an `email_sends` row before sending and gives it back if the send
  fails (0025).
- **A failed email never fails the action**; Resend's "resolved with an error"
  is checked. The daily jobs retry the welcome, Day 4 and the journey.
- **Reasons:** declining an application (D4), a claim (D8) or a review (D11)
  needs a reason typed in the admin (`components/admin/ReasonBox.jsx`); it
  goes in the email and is not stored.

| Code | Email | Sent by |
| :--- | :--- | :--- |
| B1 | Explorer welcome (app or website version) | Account creation: website `ensureProfile`; the app at account creation. `/api/email/explorer-welcome` |
| B2 | Day 4 "Follow the superheroes. Discover your local heroes." (with unsubscribe) | Daily `account-emails` job |
| B3 | Personal discovery edition 1 at Day 10 (§9.7a) | Daily `account-emails` job, only with `DISCOVERY_EDITIONS=on` |
| C1–C8 | Outreach journey (§9.8) | `/api/admin/journey/start` (C1); the `journey-emails` job (C2–C8) |
| D1 | Practitioner welcome | `/api/email/practitioner-welcome`; a day later from the daily job if held for a claim |
| D2 | Application received "Thank you for sharing {listing} with Spiritpedia" | `/api/profile/resubmit` |
| D3 | Listing live "{listing} is now live on Spiritpedia" | `/api/admin/practitioner` (Inbox → Approve only) |
| D4 | Listing not published "About your Spiritpedia listing", with the reason | `/api/admin/practitioner` (Inbox → Reject) |
| D5 | Claim request received | `/api/email/claim-request-received` |
| D6 | Ownership confirmation, to the listing's published address | `/api/admin/claim-request` (`ownership_check`) |
| D7 | Claim approved "You can now manage {listing}" | `/api/admin/claim-request`, `/api/admin/practitioner` ("Approve claim"), `/api/email/claim-approved` (instant claim) |
| D8 | Claim not confirmed "About your request to manage {listing}", with the reason | `/api/admin/claim-request` |
| D9 | Review received | `/api/email/review-received` |
| D10 | Review approved | `/api/admin/reviews` |
| D11 | Review not published, with the reason | `/api/admin/reviews`; `/api/admin/review-reports` (take down) |
| D12 | Review reported (to love@) | `/api/email/review-reported` |
| D13 | Account deleted | `/api/account/delete`; `/api/admin/person` DELETE ("Send confirmation") |
| — | Content approved / not added (owners' content, 0024) | `/api/admin/submissions` (wording in `utils/contentSubmissions.js`) |

The 22 Oct 2026 wording (D1–D5, D8, D9, D11) says plainly that we only check a
listing is genuine and really theirs; we are not judging anyone.

Sign-in and change-email codes are Supabase Auth's (templates in the
dashboard; live's Change Email template includes `{{ .Token }}`).

**Standing rule: affiliate links never go in email** (Amazon's agreement).

### 9.7a Explorer emails: Day 4, discovery editions, unsubscribe and preferences

- **Who:** explorers who have never applied (not a declined applicant, not a
  listing owner) and haven't unsubscribed (`utils/unsubscribe.js`
  `isExplorerForDay4`; `utils/discoveryEditions.js` `mayReceive`). Only
  accounts created on or after 22 Oct 2026 (`RECORDS_SINCE`), looking back at
  most 14 days, so older accounts are never suddenly emailed.
- **Day 4 (B2):** once per account, with an unsubscribe line and one-click
  `List-Unsubscribe` / `List-Unsubscribe-Post` headers.
- **Personal discovery editions (B3):** a designed HTML email ("A little space
  for discovery", subject line has no ✦): the logo header, a featured
  discovery, then at least two of: videos for their interests, someone near
  their area (or online), a timeless teacher, a free resource. Fewer than
  that and the edition is skipped (and tried daily up to day 17).
  - Selection (`utils/discoverySelect.js`, tested): deterministic per person
    and edition; from More of, saves, area, activity learning (only if
    switched on) and popularity; never a Never show subject; never a title
    that reads as a health claim (`readsAsHealthClaim`, kept broad until the
    solicitor); no repeat of a featured pick ever, or of other picks within
    three editions. "Popular" wording only when 10+ people saved the item.
  - Words in `utils/discoveryWords.js`; the email in `utils/discoveryEmail.js`
    (tables, inline styles, 600 px, Outlook button, dark scheme, phone
    stacking); data in `utils/discoveryData.js`; sending, preview and test in
    `utils/discoveryEditions.js`.
  - The lock is the `sent` row written before the email goes; a failed send
    marks it `failed`, freeing the number for the next day.
  - **Built but off:** only edition 1 (Day 10) is automatic, and only with
    `DISCOVERY_EDITIONS=on` (§5). The monthly cadence for edition 2 onwards
    is decided (monthly, skip a month when there isn't enough new) but not
    built; the table is ready for it.
  - Admin → People → an explorer → **Discoveries**: preview, left-out notes,
    test-send to love@ only, the log. Learning picks are masked as "A pick
    from personal learning — not shown".
  - Edition rows are deleted after 12 months; the online view lasts 30 days.
- **Unsubscribe and preferences:** every Day 4 and edition carries the
  unsubscribe link (`/unsubscribe?token=`, confirms first) and the
  one-click header (`/api/email/unsubscribe`); editions also carry "Change what
  I receive" (`/email-preferences?token=`). The **Discovery emails** switch on
  the account page (website `components/EmailPreferencesSwitch.jsx`; app
  `DiscoveryEmailsCard`, from build 22) does the same through
  `/api/account/email-preferences`. It stops Day 4 and editions only; account
  and review emails always go.
- **Resend suppression:** `isSuppressed()` asks Resend before each journey
  email; bounced or complained addresses stop the journey as `suppressed`.
- The Privacy Policy (dated 21 October 2026) covers these emails (legitimate
  interest, unsubscribe in every one), learning's part in them, and the
  12-month retention of edition records.

### 9.8 The healer outreach journey

Eight **plain-text** emails (C1–C8) from love@, inviting an unclaimed listing
to claim it, at `JOURNEY_SCHEDULE = [0, 21, 42, 63, 84, 105, 126, 147]` days
from `started_at`. Each carries the listing link (`/healers/{slug}`) and the
claim link (`/auth/claim?slug={slug}`, which works signed out, §9.1) and
offers removal. Started by hand from a listing's Outreach card (C1 at once);
the daily job sends at most one due email per journey, the lowest first.
- **Individuals only** (`utils/journey.js` `outreachAllowedFor`); channels,
  apps, organisations and publishers have no wording yet.
- **Stops** when the listing is claimed, removed or loses its contact address;
  when Resend lists the address as suppressed (checked before every email);
  after C8 (`sequence_complete`); or by the admin, with a reason.
- **Never again** after `asked_to_stop`, `removal_requested` or `suppressed`
  (`DO_NOT_CONTACT`).
- The double-send guard is the write itself: a conditional update claims that
  email's "sent" timestamp before sending, and puts it back if the send fails.
- **`JOURNEY_TEST_EMAIL` redirects every journey email while set.** Journeys
  have been real since 17 Nov 2026 (it no longer redirects on Vercel); it stays
  in local env files so a local server can't email a practitioner.

### 9.9 Activity (and Admin → Activity)

- **Browser:** `utils/activity.js` queues events (an item opened twice in a
  visit counts once) and sends them every 30 s, at 20 events, or when the page
  is hidden (`keepalive`). Signals: page opens (`components/TrackOpen.jsx`),
  video plays (`TrackWatch.jsx`), saves and unsaves, shares, new reviews, pill
  and filter taps, and settled searches (the subjects found, or the words only
  when nothing was found). Nothing is sent from `/admin`.
- **Server:** `/api/activity` → `utils/activityGuard.js` `cleanBatch()` drops
  anything malformed and **drops a search whose words match a crisis phrase**
  (and strips the words, keeping subjects, from an ambiguous one) → looks up
  subjects for content events → RPC `log_activity` with the caller's id when a
  Bearer token is present. Whether anything personal is kept is decided in the
  database (the member's `learning_enabled`).
- **The switch:** `components/LearningSwitch.jsx` on `/account` — "Let
  Spiritpedia learn from what I explore. Used only to tailor what you see.
  Never shown to our team, never shared, never used for advertising. Turn off
  anytime." Off by default; turning it off deletes what was learned.
- **Admin → Activity:** totals only (7 / 30 / 90 days; All / Web / App): most
  opened and saved, subjects rising, searches with no results (only terms seen
  at least twice), sign-ups by day and platform. Popularity-led, never
  commission-led.

### 9.10 Scheduled jobs (`web/vercel.json`)

All `GET`, all daily (the most a Hobby plan allows), guarded by `CRON_SECRET`
as `Authorization: Bearer` (Vercel sends its own copy) or `x-cron-secret` (for
a manual run). **503 means the secret is unset; 401 means it's wrong.**

| Job | UTC | Does |
| :--- | :--- | :--- |
| `/api/cron/activity-purge` | 05:00 | Retention: RPC `purge_activity()`; deletes every decided claim request, and every decided content submission (with any image it held), 12 months after its decision (`utils/claimRequests.js`, `utils/contentSubmissions.js`; pending ones are never touched); images uploaded to the holding bucket but never sent, after two days; and `discovery_editions` rows older than 12 months |
| `/api/cron/pending-signups` | 06:00 | Deletes `pending_user_types` older than 24 h (`?dry=1` counts only) |
| `/api/cron/broken-images` | 07:00 | Checks a seventh of the book, offering and free resource images and video thumbnails, plus every portrait, and records the run (§17.8). `?dry=1`, `?shard=N` (neither is recorded) |
| `/api/cron/journey-emails` | 08:00 | The outreach journey (C2–C8) |
| `/api/cron/push` | **hourly, :05** | **Not in `vercel.json`**: called by Supabase pg_cron on live (`supabase/scheduled/push-hourly.sql`; Hobby allows daily crons only). The push package's run (§9.11): the quiet-hours queue, then the discovery or welcome due for anyone whose local time is 10:00 or 19:00. `?dry=1` counts only. On dev, run by hand: `curl -H "x-cron-secret: …" localhost:3000/api/cron/push?dry=1` |
| `/api/cron/account-emails` | 09:00 | Day 4; discovery edition 1 at Day 10 (only with `DISCOVERY_EDITIONS=on`); the practitioner welcome a day after sign-up for anyone who neither claimed nor chose (and any welcome whose send failed). Once each per account (`email_sends`) |

`vercel.json` must stay in `web/` and Vercel's Root Directory must be `web`.

### 9.11 Push (server side)

`utils/push.js` signs a JWT with the service account (`FIREBASE_PROJECT_ID`,
`FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`) and calls FCM HTTP v1
directly. Dead tokens are removed: `UNREGISTERED`, an invalid token, and
`SENDER_ID_MISMATCH` (a token made by another Firebase project, i.e. by an
app build from before the 22 Oct 2026 move). The welcome push is sent once
per account (`notification_sends`) by `/api/push/welcome`, which answers
with a status (`sent`, `already_sent`, `no_devices`, `opted_out`,
`not_configured`, `failed`), and alongside the explorer welcome email. It
goes to **every device the account has at that moment**; a device turned on
later gets nothing. Admin → push-test sends a test to every device of one
account — the way to test a second device.

**The push package (app 1.0.1, owner's spec of 3 Nov 2026; migration
`0032`).** Invitations only, never reminders of things undone ("you
haven't…", streaks). The rules are pure functions in `utils/pushRules.js`
(tested in `pushRules.test.mjs`); `utils/pushRun.js` loads, sends and records.

- **Two switches.** **Discoveries** (`discoveries`, off until turned on in the
  app) and **Account updates** (`general`, on). IAM is not in 1.0.1.
- **Discoveries**, at most **one a week** (counting the welcome and admin
  messages), none within **48 hours of a discovery email** (an edition or
  Day 4) and never repeating its picks, nothing recommended in the last 90
  days, nothing saved, nothing under Never show, no title that reads as a
  health claim. Sent at **10:00 their time**, first match wins:
  1. **Invitations back** (only when away, and only with a strong
     recommendation; otherwise nothing). 10 days without opening the app:
     with a name, "How are you feeling today, {name}?" (opens the search);
     without, "I've picked out [item] for you. A little [subject] to explore
     at your own pace." 14 days after that, if still away, a different item:
     "Shall we discover something new? [Item] offers another way into
     [subject]. I thought you might enjoy exploring it." Then nothing until
     they come back.
  2. **New from someone they saved** (a listing's videos, books including
     co-written ones, offerings and free resources added since the save,
     within 14 days), grouped: "Something new on Spiritpedia from
     [teacher]". One item opens it; several open the teacher's page.
  3. **A free resource** for their strong subjects: "I've found a free
     [subject] resource you may enjoy. Shall we explore?"
  **Strong subjects** are More of, then learned ones only with "Let
  Spiritpedia learn" on, never `death-the-afterlife`, `nde` or
  `mediumship-spirits` from learning (`TENDER_SUBJECTS`). No search words
  are used anywhere, so a crisis or distressing search can never be named.
- **The welcome** (once, under Account updates, counting toward the limit):
  "It was lovely getting to know you, {name}. I'm here whenever you need me."
  (no name: without it), at **19:00 their time** the day after the first
  real visit (about 3 minutes, a save or a feeling search), within 3 days. It
  doesn't name a subject. The existing "Testing, testing…" note at turning
  on is unchanged.
- **Account updates** (not limited): review approved ("Your review is
  live."; opens the item), listing approved ("Your listing is live."; opens
  it), claim approved ("Your listing is ready to manage."; opens My Account),
  from `/api/admin/reviews`, `/api/admin/practitioner` and
  `/api/admin/claim-request`. **Declines are email only; nothing is pushed
  for "received".** An instant (verified) claim gets its email only: the
  person is there when it happens.
- **Time.** The app sends its UTC offset at each opening (`push_state`). In
  **quiet hours (21:00–08:00 their time)** an account update or admin message
  is queued (`push_sends.status = 'queued'`) and goes at 08:00. Nobody with
  an unknown offset gets a discovery or the welcome.
- **Already looking at it:** the app shows notifications that arrive while
  it's open itself and stays quiet when the screen it opens is on top
  (§10.11).
- **Admin → Notifications** (`/admin/notifications`,
  `components/admin/PushComposer.jsx`, `POST /api/admin/push-compose`):
  title, message with `{name}` and a required no-name version, an in-app
  path; **Send test** (one account, at once, unrecorded), **Who would get
  it?** (counts), **Send** (everyone with Discoveries on, skipping anyone who
  had a discovery this week; quiet hours wait for 08:00). Below, the last 7
  days' sends by kind (counts only). Course and retreat reminders come later.

### 9.12 Analytics, consent and legal

- GA4 (`components/Analytics.jsx`) renders only when
  `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set, the visitor has accepted, and the page
  isn't `/admin`. Not rendering *is* the gate: no script, no cookie. The choice
  is `localStorage` `sp_cookie_consent`; the footer's **Cookie settings**
  reopens the banner, and declining after accepting deletes the `_ga` cookies.
- Privacy Policy and Terms (`components/LegalPage.jsx`) are dated
  **17 October 2026**. They are a careful draft, **not legal advice**: have a
  solicitor review them before public promotion — the full list of questions
  for the solicitor is in §16.1.

### 9.13 What deploys

`web/vercel.json` → `ignoreCommand` → `scripts/vercel-ignore-build.sh`: Vercel
skips the build when nothing under `web/` changed since the **last successful
deployment** (`VERCEL_GIT_PREVIOUS_SHA`). App-, Supabase-, docs- and
README-only pushes show as **Canceled** in Vercel — the rule working. In doubt
(no previous SHA, git error) it builds.

---

## 10. The app

`app/`. The detail (structure, every rule, migrations as the app sees them,
admin Reports) is in **`app/README.md`**; this section is the overview.

### 10.1 Builds 1–24

Version `1.0.0+N`. Phases 0–3a (9–10 Oct 2026, as `0.1.0+1`) came first:
skeleton and intro, one shared crisis phrase list, Explore, emotional search,
detail pages, email-code sign-in with Library sync and account deletion, push.

| Build | Date | What it added |
| :--- | :--- | :--- |
| 1 | 10 Oct | App icon, 1.0.0, App Store build settings |
| 2 | 10 Oct | The star, the floating tab bar, Books, sharing, hearts on cards |
| 3 | 11 Oct | Fixes and polish |
| 4 | 11 Oct | Discover · Videos · Books with one subject filter; the star returns to its tab |
| 5 | 11 Oct | Two-engine search; channels kept apart from teachers; the star flies on every page change |
| 6 | 11 Oct | Push notifications turn on (waits for Apple's token) |
| 7 | 13 Oct | Reviews with report and block; tier tips; My Account refresh; email change; retreat dates; saves in Suggests |
| 8 | 13 Oct | Tier badges explain themselves when tapped (no automatic tips) |
| 9 | 13 Oct | One-row header and the frosted menu |
| 10 | — | **Not a real build**: an accidental duplicate of 9, uploaded from Xcode |
| 11 | 14 Oct | Onboarding interests, For You, Affiliate Disclosure |
| 12 | 14 Oct | Tailor Spiritpedia: More of and Never show |
| 13 | 16 Oct | More of beats Never show; saving needs an account; the Tailor star; For You rotation; the new welcome push |
| 14 | 16 Oct | "How will you use Spiritpedia?" |
| 15 | 16 Oct | Your area (Practitioners Near You); the star's conductor; the area and name questions; "Welcome back" |
| 16 | 16 Oct | The Always-location purpose string Apple's upload scan wanted (ITMS-90683) |
| 17 | 17 Oct | Account types: Organisation listings shown as channels; "OFFICIAL" |
| 18 | 17 Oct | Activity learning ("Let Spiritpedia learn from what I explore") |
| 19 | 17 Oct | **The iPad**: the same app laid out for the larger screen, both orientations, Split View |
| 20 | 18 Oct | *Built, never uploaded (replaced by 21).* Badges (tiers by type, ✓ Verified, OFFICIAL, every badge explained by the star); Official reviews; Explore More as real shelves; the iPad two-stars fix |
| 21 | 18 Oct | Build 20, plus: the tier badge top left on cards (type bottom right); the top two tiers' tips reworded |
| 22 | 22 Oct | Everything since 21: the star's first callout "Tap me anytime to come home. Press and hold to open your Library." (checked on iPhone SE and on iPad in portrait and landscape); the explorer welcome sent from the website when the account is created (not on "I'm exploring"); "review received" only for a new review, never an edit; the **Discovery emails** switch on My Account (explorers who never applied); OFFICIAL with no ✦ (badge, tip, search line). 307 tests |
| 23 | 22 Oct | **On TestFlight.** Firebase moved to the love@spiritpedia.co projects (`spiritpedia-ad62b` / `spiritpedia-dev-5e4d5`). Push checked on iPhone and iPad |
| 24 | 22 Oct | **In Apple review (1.0) and the first Google closed test build** (its files were cleared with the build folders on 27 Oct; the iOS archive `2026-10-22/Runner 3.xcarchive` is kept while 1.0 is in review). The welcome notification is asked for until the server confirms it (three tries, then at each start; build 23's iPad never sent the request); "Turn off notifications on this phone" removes the token it registered (it used to fail on the iPad); Account type shows the type set at approval; **Android**: release signing with the Play upload key, approximate-location permission, a notification arriving while the app is open shows as an in-app note with **Open**. 316 tests |
| 25 | 27 Oct | *iOS: built, never uploaded (replaced by 26; IPA and archive deleted 28 Oct). Android: in the Google closed test since 31 Oct 2026.* **For You** as a pill (For You · View All · the pillars): a whole page of their More of subjects on Discover, Videos and Books, topped up from related subjects when they chose very few, "Tailored for you: … · Edit"; anyone with subjects lands on it, anyone without on View All; with none, For You opens Tailor ("Pick a few subjects and For You fills with them."); their subjects starred (the app's gold star image) in the pillar lists; the old For You shelf and its rotation removed. **Publishing Houses** at the top of Books, new presses with no authors included. Publishers' logos on white panels and one-line meta; the medical-care note on homeopathy; **co-written books** (`0027`). 333 tests |
| 26 | 28 Oct | *iOS only; built, never uploaded (replaced by 27; IPA and archive deleted 28 Oct).* For You with nothing chosen opens the same Tailor Spiritpedia page as Account, with the same star words ("Entirely optional, and never shared. Your choices only shape what you see in Spiritpedia. Change them anytime.") and the same "Don’t show me again"; Tailor's sections now run More of · Let Spiritpedia learn from what I explore · Never show · Your Area; Your Area unset reads "Do you want me to show you practitioners in your area?" with **Set Your Area**; clearing every choice goes quietly back to View All (no "back to how everyone sees it" message). 334 tests. Not checked in the simulator (skipped at the owner's request) |
| **27** | 28 Oct | **On TestFlight** (iOS only; Android stays at 25). From For You the star always says the Tailor intro, even after "Don’t show me again" in Account. **"Let Spiritpedia learn from what I explore" signed out:** greyed, with "Sign in so I can learn from what you explore." and a **Sign in** link that signs in in a sheet and stays on Tailor (the switch looked dead on the owner's signed-out iPad and Mac; it was never an iPad layout fault). The star's words on Tailor move on as soon as the page is scrolled (whatever scrolled under them could not be tapped for a few seconds). 336 tests |
| **28 (1.0.1)** | 3 Nov | **Built for both stores** after the owner's simulator review (`app/build/ios-release/Spiritpedia-1.0.1-28.ipa`, archive `2026-11-03/Spiritpedia 1.0.1 (28).xcarchive`; `app/build/android-release/Spiritpedia-1.0.1-28.aab`, version code 28, the upload key, every native library 16 KB aligned). For the owner to upload: TestFlight and the Google closed test; 1.0.1 goes to Apple review once 1.0 is approved. The **push package** (two switches, Discoveries and Account updates; openings and the first real visit; in-app notes on both platforms, quiet about the screen already open; §9.11, §10.11); **Closest to you** (§10.8); the **hubs app side** (Schools & Academies and Retreat Centres & Platforms shelves, school and organisation pages with Our Teachers, "Founder of / Teaches at / Teaches on" lines, SCHOOL and ORGANISATION labels; §17.11). Needs migration 0032 |
| **29 (1.0.2)** | 17 Nov | **Built for both stores** from the worktree `~/Sites/spiritpedia-1.0.2` with `tool/build_release.sh` (now kept with the earlier store builds: `app/build/ios-release/Spiritpedia-1.0.2-29.ipa`, and the archive in the Organizer, `~/Library/Developer/Xcode/Archives/2026-11-17/`, build 29, `aps-environment` production, iPhone and iPad; `app/build/android-release/Spiritpedia-1.0.2-29.aab`, version code 29, the upload key). Archive opened in the Organizer for the owner to upload. **Live on both stores 18 Nov 2026.** Near You never hides anyone, subject search spellings, subject pages in tier order, crisis-check spellings, Amazon offering disclosure, nearest-first Schools and Retreat Centres, Amazon taps counted, School label. Deep links in 1.0.3 |

ays one line (`publisherMeta`: "18 authors ·
  Founded 1984", or "Independent press"); the page puts the tier, founding
  year and website on one row under the name; "Their authors are joining
  Spiritpedia soon." when there are no books yet. Same as the website (§17.5).
- **The medical-care note** ("Complementary to, not a replacement for, medical
  care.") on the homeopathy subject screen and on homeopaths' profiles
  (`core/safety/medical_note.dart`), as on the website (§18.4).
- **Co-written books** (migration `0027`): a book shows on every author's
  teacher page and publisher shelf, and the book screen names them all, each
  tappable (`data/book_authors.dart`, `Book.coHealerSlugs`, `ByLine`), as on
  the website (§17.5). Needs `0027` on live, which comes before this build.

### 10.2 Structure and startup

- `lib/main.dart`: keeps the native splash up; locks to portrait **only on a
  phone** (the screen's shorter side under 600 pt); starts Supabase with the
  session in the Keychain (`core/auth/secure_session_storage.dart`; a stale
  Keychain session from a previous install is cleared); starts Firebase
  (`initFirebase()`, live or dev options by `APP_ENV`; failing quietly means no
  push); shows a "missing configuration" screen instead of crashing without
  `--dart-define-from-file`.
- `lib/app.dart`: `MaterialApp.router`, dark only. Above the router, from the
  outside in: larger text on iPad, the **star layer** (so a star can fly from
  any screen to any other), and the **intro**. Notification taps open in-app
  paths. Debug builds accept `--dart-define=START_ROUTE=/account`.
- `lib/router.dart` (go_router): three tabs — `/` Discover, `/videos`,
  `/books` — each with its own history; `/library`, `/account`, `/tailor`,
  `/subject/:slug`, `/feel` (search; `?in=videos|books`); detail pages
  `/healers/`, `/books/`, `/videos/`, `/publishers/`, `/offerings/`,
  `/free-resources/:slug` (the website's paths, so shared links match).
- State is **Riverpod 3** without code generation; providers catch their own
  errors (`core/retry.dart`).
- The **menu** (`features/menu/app_menu.dart`) is a right-side frosted panel:
  Sign in (signed out), My Library, Account, Notifications, Tailor
  Spiritpedia, Share Spiritpedia, the website's footer statement, Terms,
  Privacy, Affiliate Disclosure, Contact.

### 10.3 The star and its conductor

There is **only ever one star on screen** (`features/star/star_layer.dart`).
- **Intro** (`features/intro/intro_overlay.dart`). First launch: "I am your
  guiding star" (2.4 s), a flight into Discover's search box, the callout "Tap
  me anytime to come home" (Got it), then onboarding. Later launches: just the
  flight, after "Welcome back, {name}" if a name is set. Reduce Motion: no
  flights.
- **Where it lives.** On a tab, in the search box; when the box scrolls away it
  flies into the start of the sticky pill row (the pills fade beneath it), and
  back. On other pages it floats at the foot (`FloatingHomeStar`); a tap goes
  home to the tab you came from, keeping the filter; press and hold opens My
  Library. Every page change is a flight along the slipstream (420–950 ms).
- **Tier tips.** The Superhero, Luminary and Local Hero badges on shelf
  headings explain the tier when tapped; nothing appears on its own.
- **The conductor** (`features/star/conductor.dart`) decides the star's one
  appearance per **session** (a cold start, or back after 30+ minutes).
  Session 1 is the intro. Then, in priority order:
  - from visit **3**, signed in with learning off: "Shall I learn from what you
    explore?" (Yes, learn / Not now);
  - from visit **5**, with no area: "Shall I show you practitioners near you?"
    (Use my location / Type my city / Not now);
  - from visit **7**, with no name: "Would you like to share your name?".
  Each is asked once, then once more at least 15 visits and 21 days later, then
  never. It waits for a quiet moment (a main tab on top, nothing open, the
  search not opened this session, 3 seconds), then flies down onto a frosted
  tray; swiping it away is "Not now". If the intro played this session, that
  was the appearance.
- **Debug builds only** (Account): Replay intro; "Star visits: N" with Set to
  3 / 5 / 7; Reset star questions. None of it reaches TestFlight.

### 10.4 Search: two engines, behind the crisis gate

`features/search/emotion_search_controller.dart`, 300 ms debounce. Every box
runs, in order: **(1) the crisis check** (synchronous, before anything is sent
— §11); **(2) the dual-path question** for ambiguous phrases; then **both
engines in parallel**:
- **Feelings:** `emotion_mappings` through the shared normaliser — exact
  emotion, the candidate cascade, then whole-word substring passes.
- **Names and titles:** `features/search/content_search.dart`, every word
  required, across teachers, channels, videos, books, subjects, courses and
  free resources.

Both show. **Scopes:** Discover's box searches everything; the Videos and
Books boxes search their own kind, with an "Also found" line. **Spiritpedia
Suggests:** one video and one book, ranked by relevance (title +1000/+600,
words matched, mapping weight), with small bonuses that never beat a title
match (people's saves via `save_counts`, More of, learned subjects, same
pillar). Never show holds name matches back behind "You've hidden this subject.
Show anyway?". 1.5 s after results settle, the search counts for activity
learning — never a crisis search.

### 10.5 Tailor Spiritpedia and onboarding

- **Onboarding** (first launch, after the intro): "Welcome to Spiritpedia. What
  interests you most?" — the five pillars, each opening into subject chips;
  "Explore Spiritpedia →" or "Skip for now"; "Anything you'd rather not see?"
  opens the same picker in Never show mode.
- **Tailor Spiritpedia** (menu, Account): Your area, **More of**, **Never
  show**, and the learning switch. The star flies in and speaks its
  introduction at the top while the choices scroll beneath ("Don't show me
  again" stops it).
- **Storage:** on the phone at once; signed in, also `user_interests`. Unsynced
  local changes win at sign-in, then the account, else local is uploaded.
- **Never show** hides an item if *any* of its subjects is hidden — unless it
  also has a More of subject (More of wins). A teacher, channel or publisher
  goes only if *every* subject they cover is hidden. An emptied view shows the
  star: "You've hidden most subjects. Adjust in Tailor Spiritpedia".

### 10.6 Personalisation ranking

`lib/data/shelf_rules.dart` (pure functions, tested) and
`app/docs/personalisation.md` (the same rules in plain English — change them
together). Nothing is ever removed by ranking, only reordered.
- **`interestLevel`:** 0 = carries a More of subject; **1 = a learned
  subject** (activity learning); 2 = another subject in a More of pillar; 3 =
  everything else. Ties: more chosen subjects, then learned weight, then the
  original order.
- **For You** (the pill, build 25; `forYouViewProvider`, `forYouShelf`,
  `forYouSubjects`): a whole page of their More of subjects on Discover,
  Videos and Books — every Discover shelf filtered to them; Videos and Books:
  New in your subjects (theirs only), a shelf per subject, More you might
  like. Under 3 subjects, topped up with learned subjects, then the rest of
  their pillars (marked "Close to yours"); a shelf short of 10 is topped up
  from level 1–2 items, and one still under 3 is left out. Landing: For You
  with subjects, View All without (learning alone is not enough). With none, the pill opens Tailor Spiritpedia, the same page as Account's (build 26); from the pill the star always says its intro, even after "Don’t show me again" in Account, and without that button (build 27); clearing every subject there goes quietly back to View All. A subject
  pill is a look on top, never saved; Clear goes back. Never show applies.
  Publishing Houses on For You: theirs, then new presses with no authors.
- **Shelves:** Worldwide (Superheroes), Rising Voices (Luminaries),
  Practitioners Near You (Local Heroes and untiered), Timeless Teachers
  (Ascended Masters), Publishing Houses, Explore These Channels (channels, apps,
  organisations; Official first). The billboard runs three Superheroes then
  one Ascended Master.
- **Learned subjects:** each score halves every 30 days; only scores ≥3, top
  five, never a More of or Never show subject.

### 10.7 Activity learning (build 18)

`lib/features/learning/learning.dart`. A queue of events (an item opened
again within 30 minutes isn't a second open) sent to `/api/activity` every
30 s, at 20 events, or when the app goes to the background, kept on the phone
if it can't go. Signals: opens, video plays, saves and unsaves, shares, new
reviews, pill and filter taps, settled searches. **Everyone's events feed the
anonymous totals; only a signed-in member with the switch on has their own
events and scores kept** — decided on the server. The switch is in Tailor
Spiritpedia, off by default, and the star asks from visit 3. Learned subjects
rank at level 1 (§10.6).

### 10.8 Location and Practitioners Near You (build 15)

- An area is a **town** from `places`, never a position.
- "Use my location" asks iOS once for **approximate** location, **When In Use**
  only (`NSLocationDefaultAccuracyReduced`); the position is rounded to 2
  decimal places (about 1 km) before `nearest_place()`, which stores nothing.
  "Type my city" searches `places`.
- **Practitioners Near You** (1.0.2 and the website, owner 10 Nov 2026):
  **sorted, never filtered.** With an area, everyone stays: those with a town
  first, nearest first, each card saying how far ("320 km away"; miles when
  the area is in the UK, US, Liberia or Myanmar), then everyone with no town.
  With no area, everyone shows as before, with "Set your area".
- **Closest to you:** when nobody is within **50 km**, the same full list is
  titled Closest to you, with "Nobody near {town} yet. These are the closest
  to you." Only when nobody in view has a town: "No practitioners near {town}
  yet." Always the area they set, never live GPS. `nearYou()`, `byDistance()`,
  `anyNear()` and `distanceLabel()` in `shelf_rules.dart`, and `nearYou` /
  `nearestFirst` in `web/utils/area.js`: change both together. Detail in
  `app/docs/personalisation.md` §4. (1.0.1 showed only those within 50 km plus
  online practitioners, and Closest to you was the 10 nearest; plan in
  `docs/reports/2026-11-03-near-you-plan.md`.)
- **Schools & Academies** and **Retreat Centres & Platforms** (1.0.2): nearest
  first once an area is set, those with no town last, nobody hidden
  (`nearestFirst()`). Subject pages list teachers in tier order, nearest first
  within each tier.
- The Always-location purpose string exists only because Apple's upload scan
  sees geolocator's unused code (ITMS-90683); the app never asks for Always.

### 10.9 Accounts and account types

- Sign-in by emailed 6-digit code, in Account or in place from the save
  prompt. **Saving needs an account** on both platforms: a signed-out heart
  opens "Save it to your Library", and the save completes after sign-in. Saves
  already on a phone move into the account at sign-in.
- **"How will you use Spiritpedia?"** once, for a new account. The explorer
  welcome (B1, app version) is sent when the account is created, not by this
  question (from build 22; earlier builds send it on "I'm exploring"). "I share my work" records the
  choice (`/api/pending-user-type`) and opens
  `spiritpedia.co/auth/signup?as=practitioner`, where the one application form
  lives. Listings are created and approved on the website (§9.5).
- **My Account:** email (change email uses two codes), account type (the type
  set at approval, §9.5), Your name
  (`user_profiles.full_name`), Tailor Spiritpedia, Notifications, Blocked
  reviewers, **Discovery emails** (from build 22; explorers who never applied:
  Day 4 and discovery editions on or off, through
  `/api/account/email-preferences`), Sign out (clears the phone's saves and
  tailoring; the account keeps them), Delete account (`/api/account/delete`,
  which sends D13).
- The app shows "OFFICIAL" listings first among channels, and organisations
  as channels.

### 10.10 Reviews and moderation (build 7, migration 0015)

Approved reviews (newest first) plus your own whatever its state; posting
upserts into `reviews` (forced to pending). Every review someone else wrote has
"⋯": **Report review** (reason, optional note; a snapshot is kept; love@ is
emailed) and **Block this reviewer** (hides all their reviews from you; listed
in Account to unblock). A banned account can't post. The admin decides on
Reports (§9.4). This is what App Store guideline 1.2 asks for.

### 10.11 Notifications

- Firebase starts at launch, but **no token exists until the person says yes**
  in Account → Notifications: the friendly screen → the system prompt (iOS;
  Android 13+) → token (waits for Apple's on iOS) → `register_push_token` →
  `notification_preferences` (General on; IAM affirmations off, reserved) →
  `/api/push/welcome` sends, once per account: "Testing, testing… just
  checking my light reaches you. Nothing to do. I'll only shine when it
  matters."
- **The welcome is asked for until the server confirms it** (from build 24):
  three tries a few seconds apart, then again at each start while the phone
  has notifications on, until the server answers `sent` or `already_sent`;
  then the phone remembers that for the account (`push_welcome_done_<user
  id>` in shared preferences). Before build 24 it was one request with its
  error swallowed: on 22 Oct 2026 an iPad turned on, saved its token and
  settings, and never reached the route (Vercel showed no request).
- **The phone remembers the token it registered** (`push_last_token`).
  "Turn off notifications on this phone" and sign-out remove that token, and
  whatever Firebase gives after waiting for Apple's, from the account, then
  delete it from Firebase (from build 24; before, it asked Firebase without
  waiting, got nothing on the iPad, and the row stayed). Account deletion
  leaves the removal to the server.
- At each start, a phone that said yes re-registers its current token (it
  rotates; this is also how phones moved to the new Firebase projects).
- **While the app is open:** the app shows the title and text as a note with
  **Open**, on both platforms (Android from build 24; iOS from 1.0.1, when
  `showWhileOpen` turned the iPhone's own banner off), and **says nothing when
  the screen it would open is already on top** (an approval seen where it
  happened). Tapping a notification opens its in-app path (`data.route`).
- **Two switches (1.0.1, migration 0032):** **Discoveries** (off until turned
  on) and **Account updates** (`general`, on). The IAM row is gone (not in
  1.0.1). What each sends: §9.11.
- **Openings and the first real visit** (`push_presence.dart`, signed in
  only): at start, sign-in and coming back after 30 minutes the app calls
  `note_app_open` with the phone's UTC offset; about 3 minutes in the app
  (paused in the background), a save or a settled feeling search calls
  `note_first_visit` once per account from the phone. Nothing about what was
  looked at.

### 10.12 iPad (build 19)

`lib/theme/layout.dart` follows the **window's width, never the device**:
under 600 pt is the phone layout, byte-for-byte as before (every iPhone, and a
narrow Split View window); 600–1000 regular; 1000+ wide. Regular and wide get
cards ×1.2 / ×1.3, margins 32 / 48, text ×1.1, and maximum widths — reading
720, forms and sheets 560, trays 520, video 900, search row 760. The billboard
puts the portrait at the right; teacher and book pages put the picture beside
the words. iPad supports all four orientations and Split View (no
`UIRequiresFullScreen`; iPadOS 26 resizes every app anyway); iPhone stays
portrait. `test/ipad_test.dart` opens every screen at ten iPad and Split View
sizes. **Landscape has been checked in layout renders, not yet on a real
iPad.**

### 10.13 Badges and Explore More shelves (build 20)

- **Badges** (`lib/data/badges.dart`, the website's `web/utils/badges.js`
  word for word; README §17.1): `ListingBadgeRow` on cards, teacher and
  publisher pages and the billboard. Every badge is tappable; the star
  explains it. The tip bubble (`StarTipHost` in `star/tier_tips.dart`) lives
  on the `StarLayer` and hangs from wherever the star rests: below it in the
  search box or pill row, above it at the foot of a page. A tap anywhere
  closes it, and only closes it.
- **Explore More** (`home/explore_more.dart`): a shelf per section in a lazy
  `SliverList`, so each shelf (and its fetch) is built only as it comes within
  the scroll view's cache extent. The list's first child is empty on purpose:
  a sliver list always builds its first child at once. The four offering
  shelves share one fetch; results are kept for the session and shared with
  For You. See all → `/explore/:section?subject=` (`ExploreAllScreen`).
  The offerings query asks only for the columns cards need
  (`_offeringCardColumns`): 230 KB over the wire for all 1,025 live
  offerings, against 251 KB for `*`. The description is most of it; a short
  description column (a computed column, by migration) would cut far more.
- **The star never doubles up:** hiding the resting star is counted per
  holder (`StarLayerState.hold`/`release`), and the star's tray waits until
  no flight or intro is carrying the star.

### 10.14 Detail pages, links, the video player

Teacher, book, video, publisher, offering and free-resource pages share
`DetailScaffold` (share, save heart, the floating star). Shares are
`https://www.spiritpedia.co{path}`. Outbound links open in the browser, never an
in-app web view. Amazon links are rebuilt as `/dp/{ASIN}` with the store's tag
from `prod.json`. Videos play in a WebView embedding `youtube-nocookie.com`,
inline.

### 10.15 Android (build 24)

The same Flutter code, built for Google Play. The developer account
(personal, love@spiritpedia.co) is verified, and **build 24 is in the closed
test with 15 testers** (a personal account needs 12+ testers for 14 days
before production; testers from Testers Community). Build 25 goes to the
closed test on 31 Oct 2026; production is applied for about 9–10 Nov 2026.
`docs/google-play.md` has every Play Console answer.

- **Package** `co.spiritpedia.app`; **minimum API 24** (Android 7), **target
  and compile API 36** (Flutter's defaults; Play requires 35+); NDK 28; Gradle
  9.3.1, Android Gradle Plugin 9.1.0, Kotlin 2.4.0, Java 17. The version comes
  from `pubspec.yaml` (`1.0.0+24` → version name 1.0.0, version code 24), so
  the iOS and Android build numbers stay the same.
- **Signing:** `app/android/app/build.gradle.kts` reads
  `~/.secrets/spiritpedia/android/key.properties`; without it a release build
  falls back to the debug key (fine for `flutter run --release`, refused by
  Play). Play App Signing holds the real app-signing key (§12.8).
- **Firebase:** `options_prod.dart` / `options_dev.dart` carry the Android apps
  of both projects. No `google-services.json` and no Google Services Gradle
  plugin: the Dart options are enough for Cloud Messaging.
- **Manifest** (`android/app/src/main/AndroidManifest.xml`): `INTERNET`;
  `POST_NOTIFICATIONS` (Android 13+, asked only after the in-app screen);
  `ACCESS_COARSE_LOCATION` only (added for build 24 — without it
  `geolocator` refused, so "Use my location" never worked on Android); FCM
  auto-init off until yes; Analytics deactivated; default notification channel
  `general`, the white star icon `ic_notification` and the brand colour;
  `queries` for https, mailto and tel links.
- **Icon:** the gold star (adaptive icon, `mipmap-anydpi-v26`).
- **Checked on the Pixel 8 emulator (Android 14), 22 Oct 2026, release build
  against live:** browse, the star's callout, the save prompt and sign-in by
  code, saving, press-and-hold the star → My Library, Account type
  "Channel", Notifications (the system prompt, the welcome recorded, a test
  notification in the background and as the in-app note, tapping it opens
  Account), turning off removes the token. **Not yet checked:** every screen
  in turn, "Use my location" on Android, a real Android phone, tablets.
- **The bundle is 16 KB page-size aligned** (every `.so` checked), as Play
  requires for API 35+.

---

## 11. The crisis intercept (website and app)

**Every search box, on both platforms, runs the crisis check first, on every
keystroke, before anything else and before anything is sent anywhere.** A match
shows the crisis screen — warm, no clinical vocabulary, a link to
[findahelpline.com](https://findahelpline.com) for free, confidential support
in the visitor's own country, and a real "Take me back to Spiritpedia" — and
nothing reaches any engine, the Enter/search key included.

- **One phrase list:** `web/shared/emotion-safety.json`. 171 crisis phrases in
  seven categories (suicidal ideation 93, self-harm 12, eating disorder 14,
  active abuse 20, sexual assault 10, child protection 7, acute crisis 15); 16
  dual-path phrases ("hearing voices": channelling or distress? — asked, never
  guessed; "distressing" goes to the crisis screen); the soft-tier line; the
  medical disclaimer ("Complementary to, not a replacement for, medical care.")
  for quantum healing, homeopathy, energy medicine and ayurveda results; the
  normalisation lists.
- **The website:** `web/utils/emotionSearchPatterns.js` in
  `components/EmotionSearch.js`. **The app:** `lib/core/safety/emotion_safety.dart`
  (a port), reading the same file through the symlink `app/assets/safety/`;
  the gates sit at the top of `emotion_search_controller.dart`.
- **They can't drift:** `web/shared/emotion-safety.cases.json` (regenerate with
  `web/scripts/generate-emotion-safety-cases.mjs`) is checked by both
  `npm test` and `flutter test`. `app/test/features/search/two_engines_test.dart`
  types every phrase, plain and as "I feel …", into every box and checks no
  engine received a call; `learning_test.dart` checks no crisis search is ever
  logged; `/api/activity` re-checks on the server.
- **Nothing personal touches it.** More of, Never show and learning apply only
  after the gates.

Change phrases only in the shared JSON. Never shorten, reorder or skip the
gates. On 17 October 2026 the four crisis test files ran 20 times in a row on
their own with no hang.

---

## 12. Run, test, build and release

### 12.1 Website

```bash
cd web
npm install
npm run dev            # http://localhost:3000, against DEV (.env.development.local)
npm test               # node --test: 143 tests in utils/*.test.mjs
npx eslint app components utils
npm run build          # what Vercel runs
```

A dev server may already be on port 3000 (`lsof -ti:3000`); `npm run dev` then
exits, which looks like a failure. **Deploying is pushing to `main`** with a
change under `web/` — show the diff and get an OK first. Confirm a deploy with
`npx vercel ls` from `web/`, or by checking the live page.

### 12.2 App

```bash
cd app
flutter pub get
flutter run --dart-define-from-file=config/dev.json    # dev database + local website (npm run dev)
flutter run --dart-define-from-file=config/prod.json   # live data
flutter analyze        # must say "No issues found"
flutter test           # 336 tests, all passing at build 27 (one dev-only test skips)
```

In this environment Flutter is run through a clean login shell:
`env -i HOME="$HOME" USER="$USER" TERM=xterm-256color SHELL=/bin/zsh /bin/zsh -l -i -c 'cd …/app && flutter test'`.

### 12.3 Simulator tours (screenshots)

A temporary integration test drives the real app (dev config) and prints
`SHOT:<name>`; a shell loop reading its output runs
`xcrun simctl io <udid> screenshot <file>` on each marker. The test is
**deleted afterwards and never committed**. Boot one simulator, run the tour,
**shut it down**. Notes:
- Xcode 27 has no Simulator app; its device window is **DeviceHub**
  (`/Applications/Xcode.app/Contents/Applications/DeviceHub.app`).
  `simctl` can't rotate a device, and an app's own request to rotate is
  ignored on an iPad that supports Split View — so landscape needs DeviceHub
  or a real iPad. With the simulator booted, open DeviceHub and rotate from a
  script: `osascript -e 'tell application "System Events" to tell process
  "DeviceHub" to click menu item "Rotate Left" of menu 1 of menu bar item
  "Controls" of menu bar 1'` ("Rotate Right" to come back), then quit DeviceHub.
- **The smallest iPhone** this Mac can run is the iPhone SE (3rd generation)
  on iOS 26.5 (375 × 667 pt). Create it for the check
  (`xcrun simctl create "iPhone SE (3rd generation)"
  com.apple.CoreSimulator.SimDeviceType.iPhone-SE-3rd-generation
  com.apple.CoreSimulator.SimRuntime.iOS-26-5`) and delete it afterwards.
- If the intro plays, that's the star's appearance for the visit: test the
  conductor's trays with the intro off.

### 12.4 Before a TestFlight build

1. Bump `version: 1.0.0+N` in `app/pubspec.yaml`. **Every upload needs a new
   number**, and the archive you upload must be the one built after the bump.
2. `flutter analyze` and `flutter test` (and `npm test` if `web/` changed).
3. Look at it in the simulator (show the project owner).
4. Commit and push (app pushes don't deploy).

### 12.5 Build

```bash
cd app
tool/build_release.sh ios
```

`tool/build_release.sh` (10 Nov 2026) is the only way to make a store build:
it refuses unless `config/prod.json` is there with every key filled
(APP_ENV prod, Supabase, website, the five AMAZON_TAG_* values) and always
passes it, so a build can never ship without live data or untagged. It runs
`flutter build ipa|appbundle --release --dart-define-from-file=config/prod.json`.

This makes `build/ios/archive/Runner.xcarchive` and
`build/ios/ipa/Spiritpedia.ipa`. Check the IPA:

```bash
mkdir /tmp/ipa && cd /tmp/ipa && unzip -q …/app/build/ios/ipa/Spiritpedia.ipa
/usr/libexec/PlistBuddy -c 'Print :CFBundleVersion' Payload/Runner.app/Info.plist   # N
codesign -d --entitlements :- Payload/Runner.app | grep -A1 aps-environment         # production
```

Also check `UIDeviceFamily` is 1 and 2 and the iPad orientations are present.
Building the IPA replaces the previous one in the same folder.

### 12.6 Upload

The project owner uploads (there is no App Store Connect API key on this Mac).
Two ways:

**A. Xcode, Distribute App** (uses the archive):
1. In Terminal: `open app/build/ios/archive/Runner.xcarchive` — Xcode opens and
   adds the archive to the Organizer (Window → Organizer → Archives).
2. Select the **Runner** archive whose version reads `1.0.0 (N)`.
3. **Distribute App** → **App Store Connect** → **Upload** → leave automatic
   signing and the defaults → **Upload**.
4. Quit Xcode when it finishes (this Mac runs short of memory with it open).

Build 10 was an accidental re-upload from Xcode; check the version in the
Organizer before pressing Distribute.

**B. Transporter:** drag `app/build/ios/ipa/Spiritpedia.ipa` into Apple's
Transporter app → Deliver.

Then in **App Store Connect → Spiritpedia**:
- The build appears under TestFlight after processing; answer the export
  compliance question (standard encryption only).
- **App Privacy** must match what the app collects. The correct label from
  build 18 on, all **linked to the user, not used for tracking**:

  | Data type | Purposes |
  | :--- | :--- |
  | Name | App Functionality |
  | Email Address | App Functionality |
  | Coarse Location | App Functionality |
  | User ID | App Functionality |
  | Device ID (the push token) | App Functionality |
  | Product Interaction | App Functionality, Analytics, Product Personalization |
  | Search History | App Functionality, Analytics, Product Personalization |
  | Other User Content (reviews, reports, blocks) | App Functionality |
  | Sensitive Info (Tailor interests and learned subjects: religious or philosophical beliefs) | App Functionality, Product Personalization |

  Nothing else: no Health data, contacts, photos, purchases, advertising ID,
  crash or performance data, and no tracking (no analytics SDK in the app).
- **Screenshots:** iPhone, and from build 19 a 13-inch iPad set (2064 × 2752
  portrait or 2752 × 2064 landscape).

### 12.7 Migrations

Write the next numbered file, idempotent, revoking default function grants
(§7.3), ending with a check `SELECT`. Show it before anyone runs it. The
project owner runs it on **dev**; check it with throwaway users (Admin API,
email confirmed, deleted afterwards). Then **live**, checked read-only. Update
§8 here.

### 12.8 Android: build, test and Google Play

```bash
cd app
tool/build_release.sh android
#   → build/app/outputs/bundle/release/app-release.aab, signed with the upload key
```

Run it through the same clean login shell as the iOS build (§12.2). The first
build downloads Gradle and its dependencies (about 3–4 GB into `~/.gradle`) and
takes about 4 minutes. Copy the bundle out before clearing `build/app`: build
25's is `app/build/android-release/Spiritpedia-1.0.0-25.aab`, with the 512 px
Play icon beside it.

**Check the bundle:**
```bash
A=app/build/android-release/Spiritpedia-1.0.0-25.aab
keytool -printcert -jarfile $A | grep SHA256     # the upload key (§4), never the debug key
```
and in the merged manifest (`build/app/intermediates/merged_manifest/release/…`)
`versionCode`, `targetSdkVersion="36"` and the permissions (§10.15). Every
native library must be 16 KB aligned (read each `.so`'s LOAD alignment; all
were 16384 or 65536 at build 24).

**The emulator** (one at a time, never with an iOS simulator running, §13):
```bash
~/Library/Android/sdk/emulator/emulator -avd Pixel_8_API_34_-_Test_Device_Clean -no-snapshot -no-boot-anim &
~/Library/Android/sdk/platform-tools/adb wait-for-device
cd app && flutter run --release -d emulator-5554 --dart-define-from-file=config/prod.json
~/Library/Android/sdk/platform-tools/adb emu kill      # when done
```
- If it exits with "A snapshot operation … is pending", delete the `*.lock`
  files in `~/.android/avd/Pixel_8_API_34_-_Test_Device_Clean.avd/` and start
  it with `-no-snapshot`.
- An old copy signed with a different key won't update
  (`INSTALL_FAILED_UPDATE_INCOMPATIBLE`; `flutter run` then quietly runs the
  old app): `adb uninstall co.spiritpedia.app` first.
- Screenshots: `adb exec-out screencap -p > shot.png`; taps:
  `adb shell input tap X Y` (the Pixel 8 is 1080 × 2400).
- Signing in sends a real code: use a real inbox (love@ was used, the owner
  read the code), never a made-up address (§14). Turn notifications off on the
  emulator afterwards so its token leaves the account.

**The upload key — back it up.** `~/.secrets/spiritpedia/android/`
holds `upload-keystore.jks` and `key.properties` (the password, randomly
generated). Put **both files** in the password manager (as attachments, or
the `.jks` as an attachment and the password as a field), and keep one
encrypted copy off this Mac (e.g. an encrypted disk image on a USB stick). With
Play App Signing, losing the upload key is recoverable (Play support can
register a new one) but slow; without a backup every update waits for that.
Never commit either file.

**Google Play:** everything to fill in, in order, is `docs/google-play.md`
(create the app, Play App Signing, app content, data safety, content rating,
target audience, store listing, the closed test).

---

## 13. This Mac: memory and disk

The development Mac has run out of both.
- **Memory:** run **one simulator at a time** and shut each down after
  (`xcrun simctl list devices booted`; `xcrun simctl shutdown <udid>`). Keep the
  Xcode app closed — builds run from the command line. **Never run the full
  test suite while a simulator tour runs.**
- **Disk** (228 GB): on 17 October 2026 it was full (130 MB free) during a
  build. Regenerable space, and how much it was then: `app/build` (keep
  `ipa/` and `archive/` until uploaded), `app/.dart_tool` (4 GB; `flutter pub
  get` recreates it), `web/.next`, Xcode `DerivedData` (3.5 GB), simulator
  data (`xcrun simctl erase <udid>`; the iPhone simulator had grown to 6.9 GB),
  `~/.gradle` (5 GB, Android only). Clearing them took it to 27 GB free.
  Check `df -h /System/Volumes/Data` before a release build (it needs a few GB).
- `~/Library/Developer/Xcode/Archives` holds archives named "App …" from
  February–September 2026 (`com.sundaysoullounge.booking`,
  `com.eliteartists.mobileapp`): **other projects', not Spiritpedia's — don't
  delete.** Of Spiritpedia's (`Runner`), only build 16's is kept (the last on
  TestFlight, for its crash reports); builds 1–21's were deleted on 22 Oct
  2026 (about 3 GB). A build's archive joins the Organizer when it is opened
  to upload (build 24's is `app/build/ios/archive/Runner.xcarchive`). Keep
  only the archive of the newest uploaded build.
- **22 October 2026, after the Android work:** about 3.5 GB free. Android
  added `~/.gradle` (3.6 GB: caches 2.9, wrapper 0.7, recreated by the next
  Android build) and the emulator lives in `~/.android/avd` (6.1 GB; its data
  can be wiped from Android Studio's Device Manager or with `emulator -avd …
  -wipe-data`). Cleared that day and safe to clear again: Xcode `DerivedData`
  (3.9 GB), `app/build/test_cache`, `app/build/ios/iphonesimulator` and
  `Debug-iphonesimulator`, `app/build/app` (Android intermediates, once the
  `.aab` is copied out). Keep `app/build/ios/SourcePackages` (1.2 GB) or the
  next iOS build downloads it again. Other big folders are not this project's
  (`~/Library/Caches/Google` 3.3 GB, VS Code updates 1.4 GB, Homebrew).
- **27–28 October 2026, builds 25–27:** the simulator and release builds
  filled the disk twice (down to 127 MB free). Cleared: Xcode `DerivedData`,
  `app/build` except `ios-release` and `android-release` (the IPAs and the
  bundle are moved there after each build; archives go to Xcode's Archives),
  the CocoaPods cache, `~/.gradle/caches` (the next Android build downloads
  about 3.5 GB again) and, with the owner's OK, the **npm cache** (`~/.npm`,
  11 GB → under 1 GB; `npm cache clean --force`). That took it to 13 GB free.
  A simulator build needs about 1.5 GB, an iOS release about 1.5 GB, an
  Android release about 4 GB with Gradle. **At close on 28 Oct:** the 25 and
  26 IPAs and archives, the build leftovers, `web/.next` and `DerivedData`
  deleted, and both simulators erased (the iPhone 18 Pro and the iPad Pro 13;
  they rebuild their iOS data, about 4 GB each, on first boot): 18 GB free.
- **30 October 2026:** about **36 GB free**.
- **2 December 2026:** the Mac froze with the disk full. The main cause: **Chrome's
  temporary copies of itself** (`/private/var/folders/…/X/com.google.Chrome.code_sign_clone`,
  14 of them, listed as 2 GB each). Chrome makes one each time it starts and removes it
  on a clean exit; headless Chrome used for testing and stopped with `pkill` left them
  behind. Close a test Chrome with a clean quit, and check that folder when space
  vanishes. Also removed: `~/Library/Caches` (except running apps' and Apple's),
  `web/.next`, `web/node_modules`, the npm and pub caches, unavailable simulators,
  Claude Code scratchpads and the Bin. Free space: 4.9 GB → **14 GB**
  (`docs/reports/2026-12-02-disk-cleanup.md`, with what still waits for the owner's OK). Reinstall: §22, "After a clean-up".
- **18 November 2026:** down to 3.8 GB, then **33 GB free**. The owner's standing safe
  list (all regenerable): Xcode DerivedData, old iOS DeviceSupport, unavailable
  simulators, CoreSimulator caches (`/Library/Developer/CoreSimulator/Caches/dyld` is
  root-owned: the owner removes it with `sudo`), Flutter and app build folders **except
  `app/build/ios-release` and `android-release`**, Gradle, CocoaPods and SPM caches,
  `web/.next`, npm and Homebrew caches. Anything else over 1 GB: list it with its size
  and ask. The iOS 18.0 simulator runtime was removed with the owner's OK; **kept on
  purpose:** the iOS 18.2 runtime (older-iOS testing), the Android emulator and NDK.
  **Never run `flutter clean` in `main`:** it deletes `app/build`, the release folders
  with it. Report: `docs/reports/2026-11-18-release-1.0.2-and-disk.md`.
- **Morning check (owner, 2 Dec 2026):** every morning starts with `df -h /` (§20).
  Under 20 GB, measure these folders, compare them with the baseline, say what has grown,
  and suggest what's safe to clear (the safe list above and the 2 Dec notes). Baseline
  after the 2 Dec clean-up (45 GB free):

  | Folder | 2 Dec 2026 | Safe to clear? |
  | :--- | ---: | :--- |
  | `/private/var/folders/*/*/X/com.google.Chrome.code_sign_clone` | 0 | Yes, with Chrome quit (leftover copies) |
  | `~/Library/Caches` | 0.3 GB | Yes, apart from running apps' |
  | `~/.npm`, `~/.pub-cache`, `~/.gradle`, CocoaPods | about 0 | Yes (reinstall: §22) |
  | `web/.next`, `web/node_modules` | 0 | Yes (`npm ci`) |
  | `app/build` (apart from `ios-release`, `android-release`) | 0 | Yes; never `flutter clean` |
  | Xcode `DerivedData`, simulators | 0, 35 MB | Yes (`xcrun simctl delete unavailable`) |
  | `~/.vscode/extensions` | 2.7 GB | Only versions in its `.obsolete` file not in use |
  | `~/Library/Application Support/Code/CachedExtensionVSIXs` | 0 | Yes |
  | `~/Library/Application Support/Claude/vm_bundles` | 0 | Yes, with the Claude app quit |
  | `~/.android/avd`, `~/Library/Android/sdk` | 6.1, 8.5 GB | Ask (kept on purpose) |
  | Chrome profile, `~/.claude`, Xcode Archives | 7.4, 2.8, 1.7 GB | No |

---

## 14. Test accounts must never cause an email

The dev Supabase project was warned in October 2026 for a high bounce rate:
browser walk-throughs had typed made-up addresses into the sign-in form.

- **Create test users through the Admin API with the email already confirmed**
  (`POST /auth/v1/admin/users` with `email_confirm: true`) — on dev only.
  Nothing is sent. Sign them in with a password grant, or
  `admin/generate_link` for a code; neither sends anything.
- **Never type a test address into the sign-in form** (website or app). For a
  signed-in browser, put the session into `localStorage` under
  `spiritpedia-auth`.
- **Create the test user's `user_profiles` row up front**, so the first-sign-in
  welcome isn't sent.
- **If a test really needs an email to arrive**, use plus-addressing on a real
  inbox (e.g. `rossbaiken+test1@gmail.com`). Never a made-up or no-mailbox
  address.
- `JOURNEY_TEST_EMAIL` redirects every outreach email while set.
- **Local runs that touch email:** start `npm run dev` with `RESEND_API_KEY=`
  empty (nothing can send) and a throwaway `ADMIN_PASSWORD` and `CRON_SECRET`
  in the process environment, never the live ones.
- The daily `account-emails` job only emails accounts created since 22 Oct
  2026; on dev, `ACCOUNT_EMAILS_SINCE` moves that date for a test (never on
  Vercel).
- **Discovery edition test-sends** go to love@ only. Deleting a test account
  from the admin sends D13 unless "Send confirmation" is unticked; on live,
  use a plus-addressed inbox (and ask before creating any live test account).
- Delete test users afterwards.

---

## 15. Things that will bite you

1. **PostgREST caps every response at 1,000 rows, silently.** Page with
   `.range()` ordered by `id`, never `created_at` alone (the bulk import gave
   thousands of rows the same timestamp).
2. **Three Supabase clients on the website**, not interchangeable:
   `utils/supabase.js` (anonymous, stateless, server components),
   `utils/supabaseAuth.js` (browser, holds the session),
   `utils/supabaseAdmin.js` (service role, server only).
3. **The anon key ships in every page and in the app.** Anything it may write,
   anyone may write.
4. **Two keys point at a listing:** videos and books carry a text
   `healer_slug`; courses and free resources a bigint `healer_id`.
5. **supabase-js returns `{ data: null, error }` instead of throwing.** A
   trailing `|| []` turns "unreachable" into "nothing here".
6. **`.env.local` is live.** A Node script reading it writes to production.
7. **`healer_slug` must never be renamed** — content finds its listing by that
   text, and the public page would 404.
8. **Deleting an account** removes the `auth.users` row and cascades through
   every personal table. **Deleting a listing** orphans its content.
   **Starting a journey** emails a real person. None of these can be undone.
9. **Env var changes need a redeploy** on Vercel (book pages are cached for an
   hour; the affiliate page is static).
10. **Riverpod 3:** a notifier must not `ref.invalidate` a provider that
    watches that same notifier — it's a circular dependency error.
11. **Deleting an `email_sends` row lets that email go again.** It is the
    once-only lock (0025); `forgetSent` is used on purpose (a decline lets a
    new application get a new D2; a deleted account's rows are cleared).
12. **A Next.js route file may only export route handlers and route
    options.** Any other export (even a constant) breaks the build; keep
    helpers unexported or in `utils/`.
13. **Approve only from the Inbox.** Changing `verification_status` by any
    other path (the SQL editor, a script) creates no listing and sends no
    email (§9.4).
14. **The Firebase app options are Dart files only** (`options_*.dart`).
    `flutterfire configure` registered the dev apps on 22 Oct 2026 but then
    failed (Ruby's `xcodeproj` gem is missing) after rewriting the Gradle
    files and adding `GoogleService-Info.plist` / `google-services.json`;
    those were reverted. To regenerate, use `firebase apps:sdkconfig` per
    app (logged in as love@: `firebase login:use love@spiritpedia.co`) and
    copy the values in.
15. **A token from another Firebase project fails with `SENDER_ID_MISMATCH`**
    and is now removed as dead. Any future project move strands every saved
    token until each phone opens a build with the new options.
16. **A welcome that was never requested leaves no trace** in the database:
    check Vercel's logs for `/api/push/welcome` before blaming delivery.
17. **Some YouTube channel pictures (`yt3.googleusercontent.com`) don't load
    on localhost.** Google refuses them when the page is
    `http://localhost:3000`. The same URLs load on www.spiritpedia.co and
    with no referrer (checked 30 Oct 2026 on Pamela Miles's and Skies and
    Flora's). A teacher photo that's broken only locally is this, not a dead
    link.

---

## 16. Known issues, open items and what's next

### 16.1 Before the App Store launch

1. **iOS:** 1.0 is in Apple review; **build 27 is on TestFlight**. Test it
   there: turn notifications off and on on the iPad (the
   token row should go and come back), check the welcome logic on a new
   account, and the signed-out learning switch's Sign in.
2. **Google Play** (§10.15, §12.8, `docs/google-play.md`): the closed test
   is live with 15 testers; build 25 went to it on 31 Oct 2026;
   apply for production about 9–10 Nov 2026. A reviewer demo account only if
   Apple asks (top of this file).
3. **Delete the old Firebase projects** under the Elite Artists Google
   account, `spiritpedia-d190c` and `spiritpedia-dev` (the move was finished
   and checked on 22 Oct 2026: §4). Only installs older than build 23 used
   them; their notifications stopped when the website switched.
4. **Notifications, still open:**
   - The **General** switch saves the preference but leaves the device token
     registered (it stops sends at the server, which is enough).
   - **The welcome tray needs a redesign:** in-app messages must never appear
     abruptly — wait for a main tab, the star flies down onto a frosted tray,
     never repeat "I am your guiding star", swipe or tap to dismiss, hide
     after a few seconds.
   - Fixed in build 24: the welcome that was never requested (it is now asked
     for until confirmed) and "Turn off on this phone" / sign-out leaving the
     token on the account (§10.11).
5. **Email change: retest on live** (change, both codes arrive, the app and
   admin show the new address). An earlier test left two live accounts
   (rossbaiken@ and wiseoly@); both are kept.
6. **The polish pass** across the app (from testing build 13 on a phone).
7. **Questions for a solicitor** (before public promotion; the legal pages are
   a careful draft, not legal advice):
   1. **The legal pages:** the Terms of Use and the Privacy Policy, as a whole.
   2. **Trademark:** registering "Spiritpedia" (and the star mark).
   3. **Marketing emails as a sole trader:** what consent and opt-out rules
      apply to outreach and future mailshots sent by a sole trader. **Cold
      email:** whether the outreach journey may go to practitioners' published
      addresses (`JOURNEY_TEST_EMAIL` stays set until this is answered).
      **Soft opt-in:** whether Day 4 and discovery editions to free accounts
      need a consent tick at sign-up before public launch.
      **Health-claim filter:** whether the discovery editions' title filter
      (`readsAsHealthClaim`) can be narrowed.
   4. **Spiritual interests as sensitive data:** whether Tailor Spiritpedia's
      choices and learned subjects count as special category data (religious
      or philosophical beliefs) under UK GDPR, and what that requires.
   5. **Activity-learning consent:** whether the switch (off by default, its
      wording, the consent timestamp, deletion when turned off) is valid
      consent.
   6. **Location data:** approximate location, rounded to a town and stored as
      a town only — what the Privacy Policy must say.
   7. **Mentioning Netflix in ads:** whether advertising can compare
      Spiritpedia to Netflix by name.
   8. **The App Store seller name vs the Privacy Policy's named controller:**
      whether they must match, and how.
   9. **BCC-ing every email to a Gmail archive:** whether that's acceptable,
      and what to say about it.
   10. **The UK ICO data protection fee:** whether it applies.
8. **App Store listing:** description, keywords, screenshots (iPhone and
   iPad), the privacy label above.

### 16.2 Emails

- **Switch on discovery editions** once the test-sends look right in Gmail,
  Apple Mail and Outlook: `DISCOVERY_EDITIONS=on` (§5). The earliest real
  edition 1 is for accounts created on 22 Oct 2026, on 1 November.
- **The monthly cadence** for edition 2 onwards: decided (monthly after Day
  10; skip a month when there isn't enough new), not built.
- **Listing photos:** most dev listing photos are hotlinked low-resolution
  images (93 of ~125 from `encrypted-tbn0.gstatic.com`), which is why the
  edition's featured photo is small. Copying listing photos into our own
  storage is a separate project.
- **Outreach is on for every kind** (owner, 17 Nov 2026): the owner starts each
  journey by hand from the listing's Outreach tab (publishers: Admin →
  Publishers → Email journey). The first real one was started 17 Nov 2026.
- **Most account and review emails are not retried** if Resend fails (only the
  welcome, Day 4 and the journey are); the Inbox says when an email didn't go.
- Account and review emails are simple HTML with no logo header; only the
  discovery edition has one.
- Dev Supabase is on the free plan: its sign-in emails use default templates.

### 16.3 Website follow-ups and gaps

- `app/docs/website-followups.md`: issues found while building the app.
  Channels mixed with teachers: fixed (18 Oct 2026). Memberships, search and
  offering dates: open.
- **Explore More on the website** is still tiles that fetch on demand. Real
  shelves would load as fast if each fetched only as it scrolls into view
  (an IntersectionObserver, as the app does with its cache extent) and asked
  for 12 rows rather than every live offering.
- **Report and block on website reviews** ("⋯" as in the app).
- **Back up the content:** a periodic `pg_dump --data-only` of the content
  tables to private storage, not git.
- **"Suggest a change"**: the public flagging content that isn't theirs.
  Separate from owners' own edits (0024), and later.
- **Delete the spare Vercel project** `spiritpedia` once nothing needs
  `spiritpedia.vercel.app`.
- Dead code: `PractitionersTab`, `AccountsTab` in
  `components/admin/AdminLiveTabs.jsx`.
- Smaller: a branded 404 page; reviews for healers and publishers (the table
  allows them; no UI); a `claimed_at` column (claimed status is inferred);
  Admin Messages / Mailshots / Settings are placeholders (mailshots will need
  the same unsubscribe and once-only rules as §9.7); subject pages still
  `select('*')` four collections uncapped (a TODO names the numbers).

### 16.4 What's next

- **Content ingestion, one healer at a time** (§18), towards 5,000 videos and
  5,000 books. Admin → Ingestion (`components/admin/ContentIngestion.jsx`)
  still adds single items by hand.
- **Android, after the closed test:** a pass over every screen on a real
  Android phone (the app was designed on iPhone/iPad), "Use my location" on
  Android, tablets, and Android's own back behaviour (it goes to Discover
  first).
- **IAM affirmations:** the reserved `notification_preferences.iam_affirmations`
  switch (off) is waiting for the affirmation notifications.
- **Amazon:** each of the five Associates accounts needs three qualifying sales
  by about 6 April 2027 or it closes; the Product Advertising API (licensed
  covers, prices) needs those sales first (§17.6).

---

## 17. Reference

### 17.1 Badges explained

Copied in full in `docs/admin-guide.md` (with the star's tips and how to
approve).

- **Type:** what it is. Practitioner (shown as "Individual" in admin),
  Channel (YouTube or podcast), App, Organisation, Publisher. Set at approval.
- **Tier:** how big it is. Set by the admin. **Never for sale:** paying for a
  listing never buys a tier.
- **✓ Verified:** the owner has confirmed it's theirs. Automatic, no checkbox
  (`verified`, migration 0023).
- **OFFICIAL:** Spiritpedia's own account only. Automatic, no checkbox
  (`healers.official`, migration 0023). No tier badge. The badge is the word
  OFFICIAL with no symbol (no ✦, §2).
- **Website search rows** show a small tier glyph: Superhero ★, Ascended
  Master ✹, Luminary ✶, Local Hero ◆, no tier ●; Spiritpedia's own listing
  shows the gold star logo image.

| Colour | Practitioners | Channels, apps, organisations, publishers | Stored as |
| :--- | :--- | :--- | :--- |
| Gold | Superhero | Superstar | `superhero` |
| Purple | Luminary | Shining Star | `luminary` |
| Green | Local Hero | Rising Star | `local_hero` |

Ascended Master (`ascended_master`) stays as it is, for people only: shown in
Timeless Teachers with a lifespan (`1931 — 2015`, or `b. 1931`). Guidance,
shown in admin and matching the star's tips: Superhero / Superstar ≈ worldwide
reach, 1M+ followers across social media; Luminary / Shining Star ≈ hundreds of
thousands; Local Hero ≈ a practitioner available in their area; Rising Star ≈
growing, under 100k.

**The tier rule: followers added together** (owner, 31 Oct 2026). This is the
one rule for every brief, template, sprint and ingestion; older wording that
judged a single platform on its own (e.g. "50K+ on one platform") is out of
date.

1. Add up the followers on **all** the listing's own accounts that can be read
   without logging in: YouTube subscribers (from the channel's own header row,
   next to its own @handle), Instagram, Facebook, X, TikTok, and hub
   followers such as Insight Timer.
2. Don't count company or shared accounts unless the listing *is* that brand
   (e.g. a couple's joint channel listed as the couple). Don't count a
   podcast's audience figures as followers.
3. Compare the total:

   | Total followers | Practitioners | Channels, apps, organisations, publishers |
   | :--- | :--- | :--- |
   | 1,000,000 or more | Superhero | Superstar |
   | 100,000 to 999,999 | Luminary | Shining Star |
   | under 100,000 | Local Hero | Rising Star |

4. Record each count, where it was read and the date, and the total, in the
   plan (`sprint.tier_evidence`, e.g. `Insight Timer 97.5k (profile, 31 Oct
   2026); Instagram 40k (og:description, 31 Oct 2026); YouTube 12k (channel
   page) → ~150k total → luminary`). If a count can't be read, say so.
   Flag totals of 80k–150k and 0.8M–1.5M as borderline.
5. **Raising a tier above the total** is allowed for two reasons only, and
   the reason is always recorded in the plan (`sprint.tier_override`):
   **editorial stature** (a major author in their field, the founder of a
   hub; the owner decides) and **student counts** (published numbers of
   students taught, e.g. course enrolments on a hub or a school's stated
   alumni, read the same way as followers).

Ascended Master is separate: anyone who has died, whatever their total
(§18.4). On cards the tier (with ✓ Verified, or OFFICIAL) sits
top left, the heart top right, a channel's type bottom right.

Every listing except Spiritpedia shows its tier, on cards and profiles,
website and app; channels, apps and organisations also show their type, beside
the tier. The button says **Book with [first name] →** for practitioners and
**Visit [name] →** for everyone else, Spiritpedia included.

### 17.2 Entity types

`healers.entity_type`: **individual** (NULL counts as individual), **channel**
(YouTube channel, podcast, collective), **app**, **organisation** (since
`0020`). Channels, apps and organisations keep their tier (named Superstar,
Shining Star, Rising Star) but leave the tier shelves, the billboard and
Practitioners Near You for **Explore These Channels**, Spiritpedia's own first.
On subject pages, in search and in My Library they are listed apart from the
teachers, on both platforms. **Schools** (`school`, since `0029`; §17.11) are
listed apart from the teachers in the same way, but have their own shelf,
**Schools & Academies**, instead of Explore These Channels. Schools and
organisations are **hubs**: teachers can be linked to them (`hub_teachers`,
since `0030`; §17.11). **Publishers** are
their own table, with a tier since `0023`.

### 17.3 Subjects and the homepage

- **Five pillars** (`SUBJECT_TAXONOMY` in `web/components/SubjectPills.js`; the
  app mirrors them): Emotional Healing · Consciousness · Manifestation &
  Creation · Mystical & Spiritual Exploration · Body & Energy. 42 subjects in
  `subjects`; `subject_slugs` is a Postgres array matched with `@>` (so
  `eft-tapping` is one whole element).
- **Homepage:** navbar → emotional search → sticky subject pills → **Videos |
  Discover** tabs. **Discover** (default, server-rendered): the billboard
  (Superheroes and Ascended Masters three-to-one, rotating every 8 s), then
  Worldwide, Rising Voices, Practitioners Near You, Timeless Teachers,
  Publishing Houses, Explore These Channels, and **Explore More**, whose
  shelves (Free Resources, Books, Courses, Retreats, Downloads) are fetched
  only when chosen (first load went from ~8 MB to ~824 KB). **Videos** fetches
  nothing until opened: New to Spiritpedia, one shelf per pillar, Watch &
  Learn; with a subject filter, one shelf per teacher; and **For You** for a
  signed-in member with enough saves (rarity-weighted).
- An empty shelf renders nothing. Courses and free resources show only while
  `is_active` and not past `end_date`.

### 17.4 How a phrase finds its subjects (both platforms)

After normalising (lower-case, apostrophes stripped, ~117 lead-ins like "i
feel" peeled), four passes, first hit wins:
1. **Candidate cascade** — the query, then one candidate per lead-in, exact on
   the indexed `emotion` column.
2. **Content-token containment** — a stored emotion whose every content word is
   in the query ("my mum just died" → `my mum died`). Full coverage only; a
   looser rule matched "figured out" to `burnt out`.
3. **Reverse substring** — a stored emotion inside the query.
4. **Forward substring** — a stored emotion containing the query, whole words
   only (so "hope" doesn't find `hopeless`).

A query that is only stopwords retries against a smaller stopword set.
`emotion_mappings`: 701 emotions, 3,531 weighted rows, all 42 subjects, stored
lower-case and apostrophe-free. No fuzzy matching, by choice. Known gaps:
missing noun forms, a few unmatched phrases, typos.

### 17.5 Publishing houses

First-class entities: a homepage shelf with live author counts
(`publisher_healers`), profiles with one book shelf per author (by tier),
favourites (Saved Publishers in My Library). Since `0020` a publisher can be
claimed and has its own dashboard.

**How a publisher looks (since 23 Oct 2026, website; app from build 25):**
- **The logo panel** (`web/components/PublisherLogo.jsx`, shared by the card
  and the page; the app's `PublisherLogo`): whatever the logo — black
  wordmark, pale lilac one, wide banner, square icon — it sits on a white,
  rounded, padded panel, contained and centred, never stretched or cropped.
  White because most logos come on white; it keeps pale and dark logos
  readable on the dark site. On the card the panel is held at 16:9 so a
  logo's own shape never changes the card's height. No logo, or a broken
  one: the publisher's initial on the same panel. Which logo to store is an
  ingestion rule (§18.5: a square or high-contrast one).
- **The card's meta line** is always exactly one line, so cards line up:
  "18 authors · Founded 1984", "1 author", "Founded 1985", or **"Independent
  press"** when there is neither a count nor a year.
- **The page:** the logo panel with the name beside it (stacked and centred
  on a phone), and under the name one row: the tier pill, "Founded YYYY" when
  known, "Visit website →". The description runs full width below, capped
  and scrollable. Then Our Authors, Our Channels, and Published Titles (one
  shelf per author). With no books yet it says **"Their authors are joining
  Spiritpedia soon."**, which goes by itself once a linked author has a book.

**Co-written books (migration `0027`, on dev and live; website since 27 Oct
2026, app from build 25).** A book has one main author (`books.healer_slug`) and any number
of co-authors (`books.co_healer_slugs`). A co-written book shows on **every**
author's teacher page and on each author's shelf on a publisher page, and the
book page names them all, each linked ("By Amron Bevels and Amy Belair").
Editing (the practitioner and publisher dashboards, the admin) stays with the
main author. The shared helpers: `web/utils/bookAuthors.js` and
`app/lib/data/book_authors.dart` (the same filter:
`healer_slug.in.(…),co_healer_slugs.ov.{…}`). Ingestion adds co-authors
through the plan (§18.3). Search, Explore More and the subject pages don't
filter by author, so they're unchanged.

### 17.6 Amazon Associates

- Tags are decided in one place per platform (`web/utils/affiliate.js`,
  `app/lib/core/affiliate/amazon.dart`) and **never stored**: each link is
  rebuilt as `https://www.{host}/dp/{ASIN}` and tagged for the store it already
  points at, from `AMAZON_TAG_US` / `_UK` / `_CA` / `_ES` / `_AU` (`_DE` `_FR`
  `_IT` recognised, unset). Website: Vercel variables. App: `app/config/prod.json`
  — **change both** when a tag changes.
- Only the book page's "Buy on Amazon" button is monetised
  (`rel="sponsored noopener noreferrer"`), with a one-line disclosure under it
  and `/affiliate-disclosure` in the footer. No prices shown. Never in email.
- OneLink is configured in the US and UK dashboards (no site code).
- Six book rows have unusable Amazon URLs and show no button (Goodreads URLs in
  `amazon_url` for books 114, 115, 133, 169, 171; a 9-character ASIN on 633).
- **Each account needs three qualifying sales by about 6 April 2027** (our own
  purchases don't count). PA-API (licensed covers and prices) comes after.

### 17.7 Content (measured on live, 8 October 2026)

126 listings (61 Superhero, 48 Luminary, 14 Ascended Master, 3 Local Hero; 116
individual, 9 channel, 1 app at the time) · 2,269 videos · 963 books · 1,103
courses and offerings · 461 free resources · 2 publishers (Hay House, Sounds
True) · 42 subjects · 4,895 sitemap URLs. Target: 5,000 videos and 5,000 books.

### 17.8 The broken-images audit

A daily cron (07:00 UTC) checks a seventh of the book covers, offering and
free resource images and video thumbnails each day, so each one weekly, and
every teacher's three photos daily. About 1,150 URLs a run, 15–32 s against a
40 s cut-off (measured 27 Oct 2026). Failures go in `broken_images`, shown in
the admin Inbox from their second failure.
- **Rules learned from false positives:** always send a User-Agent; a 404 is
  final, a 403 must fail twice; a 200 with an HTML body is a broken image;
  vague content types are judged by their magic bytes; a 202 is a bot
  challenge (counted as undetermined, not broken); URLs are dealt round-robin
  by host.
- **Kinds of problem (`problem`, `0028`):** `broken`; `placeholder`, a stand-in
  picture known by its file name (`no-cover.png` and similar; the name only,
  because imagekit URLs carry `di-placeholder…` as a setting on real photos),
  listed but not in the badge; `video_removed`, a thumbnail at
  `img.youtube.com` answering 404, which means the video was deleted or made
  private. Its fix is to delete the video.
- **Leaving the queue:** the check clears a row when the image works again or
  the record no longer exists; saving a new image in the admin clears it at
  once. There's no dismiss.
- **The status line:** the Inbox shows when the check last ran, its shard, how
  many it checked and cleared, in amber when it's over 26 hours old, was cut
  short or failed (`broken_image_runs`).
- **Fixed 27 Oct 2026:** a scheduled run has no `?shard=`, and
  `Number(null)` is 0, so from 6 to 27 October every run checked shard 0 and
  the other six never again. `pickShard` in `utils/brokenImages.js` (tested).
- Four portraits behind bot challenges (wim-hof, jason-stephenson,
  justin-perry, mikao-usui) can't be checked.
- Fixing what it finds: §19.

### 17.9 Deliberately unfinished (don't "fix" without knowing why)

- No outreach journey started; journey emails are plain text (their two links
  written out), on purpose.
- Discovery editions are off until `DISCOVERY_EDITIONS=on`; edition 2 onwards
  isn't built.
- The admin search box and bell are rendered but inert.
- No fuzzy matching in emotion search.
- `courses.affiliate_status` is effectively unused, with drifted values.
- `broken_images` counts "undetermined" separately from broken.

### 17.10 Verifying a change

- `web/utils/*.js` are plain ES modules: a `node --input-type=module` script can
  import the real code and run it against a database. Never re-implement the
  pipeline in a harness; compare old and new by importing
  `git show HEAD:file` beside the current file.
- Driving the website's search box in a browser needs real keystrokes (click by
  accessibility ref, type, wait ~2 s); synthetic input events don't update React.
- The search dropdown shows two things: the emotion carousel and universal hits
  under section headers. A non-empty panel doesn't mean the emotion matched.

### 17.11 Schools and hubs

A **hub** is a School or an Organisation with teachers linked to it
(`hub_teachers`, `0030`; `isHub` in `web/utils/listings.js`). A school trains
and certifies teachers (White Tiger Qigong); an organisation is a network or
platform hosting independent teachers (The Shift Network). Channels are not
hubs: a channel is its creators' own brand. Hubs are what content sprints are
built around (§18.7).

Schools: organisations that train and certify teachers (migration `0029`; website
since 30 Oct 2026, app from 1.0.1). A school is a **listing**
(`healers.entity_type = 'school'`), not its own table like publishers,
because it owns content: its story, offerings, videos, reviews and saves all
work as for any listing, and converting a Channel is one change of type.
From publishers it borrows the link table, the logo panel and the shelf card.

- **Teachers:** `hub_teachers` links a school or organisation to its
  teachers, as **Founder** or **Instructor**; a teacher can belong to several
  hubs. Linked through ingestion (`teaches_at`, §18.3), `scripts/link-hub.mjs`
  for teachers already listed (§18.7), or the admin (a School's or
  Organisation's Profile tab → Teachers, by slug).
- **The school's page** (`/healers/{slug}`, the same address it always had):
  its picture on the white logo panel (`PublisherLogo`), the School pill,
  "Founded YYYY · Visit website →", then **Our Teachers** (founder first,
  then by tier and name) above its own shelves.
- **A teacher's page:** under the name, each hub linked: "Founder of …",
  "Teaches at …" (a school), "Teaches on …" (an organisation), in that order
  (`hubLinkPrefix`). An organisation's page lists **Our Teachers** like a
  school's, but keeps its own picture rather than the logo panel.
- **Discover:** **Schools & Academies** after Publishing Houses
  (`SchoolCard`: logo panel, "5 teachers · Founded 2008"). Schools leave
  Explore These Channels; in search, subject pages and My Library they are
  with the channels (`isPlatform`), labelled School.
- **Admin:** School in both type dropdowns, a Founded field, the Teachers
  list, and a Schools count on the overview.
- **Outreach:** unchanged. Journeys go to individuals only
  (`outreachAllowedFor`), so a school is left out like a channel; its
  teachers keep their own.
- **First schools:** White Tiger Qigong (Tevia Feng, founder, and instructors),
  Skies and Flora (Shaka, founder). The first organisation with teachers: The
  Shift Network (16 linked; the rest are the sprint pipeline, §18.7). Boho
  Beautiful and Breathe and Flow stay Channels (owner, 30 Oct 2026; couples
  stay as the hub, no separate founder profiles).

---

## 18. Content ingestion

When the project owner says **"content ingestion: here's [healer]"**, this is
the routine. One healer at a time, **fast and cheap**: the script does the
mechanical work (images above all, which used to take ~40 minutes a healer
by hand), and the assistant only turns the audit into a plan and handles
what the script couldn't solve. Spend credits on features, not on checking
items one by one.

### 18.1 The assistant's part, every time

1. Save the audit unchanged as `docs/content-audits/<healer-slug>.md` (ask
   for it if it wasn't pasted).
2. Turn it into the plan file `docs/content-audits/<healer-slug>.json` (18.3).
   For a **new healer**, write the healer row from the profile research too:
   bio, subjects, socials, and a **suggested** tier and type (§17.1).
3. Run the script on dev (it changes nothing):
   `node scripts/ingest.mjs docs/content-audits/<healer-slug>.json --env dev`
4. Handle **only** what it lists as UNSOLVED or PROBLEMS. Don't re-check what
   it solved.
5. Insert on dev: the same command with `--insert`.
6. Tell the owner exactly which pages to look at on localhost (the local site
   stays running on dev the whole time: `cd web && npm run dev`). List the
   defaults that were applied, briefly, and the suggested tier and type for a
   new healer. Then **stop** until they say OK.
7. Only after their OK: `--env live --insert` with the same plan. Don't start
   the next healer until they say so.
8. Commit the audit, the plan and the `.inserted.json` logs (`docs/` doesn't
   deploy).

**Batch mode** (the usual way since 23 Oct 2026): the owner sends several
audits at once. Ingest them one after another on dev without stopping, then
give **one** list of pages to check for the whole batch, with the defaults
applied and anything held back. Live only after their OK for the batch.
Keep going without them unless something genuinely needs their decision.

**Speed over perfection.** Make sensible default decisions without asking:
the first good image, the broadest subject dropped when there are more than
3, genuinely different items with the same title both kept, prices shortened
to the site's style (`$24.95 USD`). **Stop only** for what can't be decided:
a subject that doesn't exist, or content that looks harmful. A full
inventory audit against Spiritpedia's standards is a separate, later job.

### 18.2 What the script does (`scripts/ingest.mjs`)

```bash
node scripts/ingest.mjs <plan.json> --env dev               # find images, check, report
node scripts/ingest.mjs <plan.json> --env dev --insert      # the same, then insert
node scripts/ingest.mjs <plan.json> --env dev --rollback    # delete exactly what it inserted
# --verbose lists every item skipped as already in
```

- **Images**, all fetched in parallel, 30 seconds per item, no long-term
  stability checks (the daily broken-images check, §17.8, catches anything
  that breaks later). A good image loads, is an image, and is at least 300 px
  on its longer side. Google thumbnails (`encrypted-tbn0.gstatic.com`) and
  "image links" that are really web pages are replaced.
  - **Books:** the cover built from the ASIN
    (`https://m.media-amazon.com/images/P/{ASIN}.01._SCLZZZZZZZ_.jpg`, the
    publisher's cover, 500 px tall; an image server, not an Amazon page),
    which also corrects covers an audit got wrong; else the audit's cover if
    good; else Open Library's cover for the ISBN (never its search, which
    its robots.txt disallows; changed 3 Nov 2026).
    Amazon product pages are never opened (amazon.com's robots.txt blocks
    Claude agents; changed 3 Nov 2026). Kindle
    ASINs (`B0…`) and Indian-published titles often need the later steps.
    `"cover": null` puts a book in without one.
  - **Offerings and free resources:** the page's share image (`og:image`,
    then `twitter:image`), else its first large image, else the page in the
    item's optional `page` field, else the audit's image if good. Then, as
    defaults: the cover of a book in the plan that the title names (a
    teleclass on a book), else the healer's photo. `"image": null` means
    deliberately none.
  - **New healers:** their YouTube channel's picture (nearly always their
    face), else their official site's share image.
  - **Videos:** no image (YouTube supplies the thumbnail); each is confirmed
    still on YouTube (oEmbed), and one that isn't is left out.
  - **An existing healer's photos:** certainly unusable ones (Google
    thumbnails, 404 or 410, not an image, too small) are dropped; one it
    can't check (robots.txt, an off-limits host, a refusal or no answer)
    stays (12 Nov 2026); if none is left, one is found as for a new healer.
- **Amazon:** never fetched. Each ISBN-10 ASIN is checked on Open Library
  (`openlibrary.org/isbn/<isbn>.json`): not found there is unsolved, any
  other failure and every Kindle `B0…` ASIN is listed for a human to confirm.
  The store link defaults to amazon.com; a UK-only edition keeps its
  `amazon.co.uk` link (a default, listed).
- **Fetching:** every request names itself honestly
  (`SpiritpediaIngest/1.0 (+https://www.spiritpedia.co)`, in
  `scripts/lib/images.mjs`), never a browser's user agent (§18.4, blocked
  means skip; until 3 Nov 2026 it sent a Chrome one).
- **An existing healer** can be changed through the plan's
  `healer.update` (e.g. `{"booking_url": null, "youtube_url": "…"}`); the
  old values are logged, and `--rollback` puts them back.
- **Defaults it applies, and lists:** more than 3 subjects → the broadest go
  first (`spirituality`, `consciousness`, `spiritual-awakening`, … see
  `BROADEST`); the image fallbacks above.
- **Checks:** every subject exists (unknown → PROBLEM); product and resource
  types; tier, type and the Ascended Master rules for a new healer; and
  duplicates, which are skipped: a video by YouTube id anywhere; a book by
  ASIN anywhere, or another edition of the same title under this healer; an
  offering by link or the same title; a free resource by link; anything an
  owner removed (`content_removals`, §9.5a), by tidied link or by title on the
  same listing (§18.4). A same-titled book under another
  healer is noted and added anyway.
- **Writes back** the images it found and the subjects it trimmed into the
  plan, so the plan records what went in. After the first insert it sets
  `"images_final": true`, which freezes the images: live gets exactly what
  was checked on dev.
- **Inserts** only when nothing is unsolved. Slugs are made unique (the
  title, or the item's own `slug`; `-2`, `-3` on a clash). Each row is logged
  as it goes in `<plan>.<env>.inserted.json`, so a half-finished run is safe
  to run again (what's in is skipped) and `--rollback` deletes exactly the
  logged rows and the healer it created.
- Reads keys from `web/.env.development.local` (dev) or `web/.env.local`
  (live) without printing them, and refuses to run if the file points at the
  wrong project. On dev, a bigint id that collides (dev's id sequences lag
  behind its copied data) is retried with the next free id.

### 18.3 The plan file

```json
{
  "healer": {
    "healer_slug": "napoleon-hill",
    "create": {
      "name": "", "bio": "", "tier": "superhero|luminary|local_hero|ascended_master",
      "entity_type": "individual|channel|app|organisation|school", "subjects": [],
      "founded_year": null,
      "birth_year": null, "death_year": null,
      "website_url": "", "youtube_url": "", "instagram_url": "", "facebook_url": "",
      "twitter_url": "", "tiktok_url": "", "booking_url": "", "contact_email": "",
      "availability": "worldwide|local|local_online", "city": "", "country": "",
      "image_urls": []
    },
    "location_source": "the page that publishes their base",
    "no_public_base": "only when none is published: why"
  },
  "videos": [{ "title": "", "url": "https://www.youtube.com/watch?v=…", "subjects": [] }],
  "books": [{ "title": "", "slug": "", "author": "", "asin": "…", "store": "amazon.com",
              "goodreads_url": "", "worldofbooks_url": null, "description": "", "subjects": [],
              "co_authors": [] }],
  "co_authorships": [{ "book_slug": "the-priestess-transmissions", "add": ["amy-belair"] }],
  "teaches_at": [{ "hub": "white-tiger-qigong", "role": "founder|instructor" }],
  "courses": [{ "title": "", "url": "", "page": "", "description": "", "price": "", "image": "",
                "product_type": "course|retreat|download|membership",
                "start_date": null, "end_date": null, "subjects": [] }],
  "free_resources": [{ "title": "", "url": "", "description": "", "image": "", "featured": false,
                       "resource_type": "practice|download|meditation|workshop|mini_course", "subjects": [] }]
}
```

`create` only for a new healer (leave it out when the healer exists);
`update` only for an existing one (only the fields to change). Any
item may carry its own `slug` (the audit's, usually shorter than the title).
Copy the audit's image links in; the script keeps or replaces them.

**Co-written books** (§17.5): the plan's healer is the main author; list the
other authors' healer slugs in the book's `co_authors` (each must already be
on Spiritpedia). For a book that's **already in** under its other author
(an ASIN can only be in once), add the co-author with `co_authorships` in
the new author's plan instead. `--rollback` puts the old co-author list back.

**Schools** (§17.11): a school is a healer with `"entity_type": "school"` and,
when known, `founded_year`. A teacher's plan links them with `teaches_at`
(the hub must already be in, as a school or organisation; the older key
`school` still works); `--rollback` removes the link.
Turning a Channel into a School is a plan with `"update": { "entity_type":
"school" }` (example: `skies-and-flora-school.json`).

### 18.4 The rules

- **Locked listings** (owner, 18 Nov 2026; §20.1): a listing locked "keep
  minimal" at its owner's request gets nothing new. The ingest stops on it,
  link-hub won't link it, and the database refuses the insert. Never work
  round a lock; put the lead under "For you to decide".
- **Claimed listings** (owner, 30 Nov 2026): a listing or publisher its owner
  has claimed gets nothing from a sprint: no items, no profile update, no hub,
  co-author or publisher link. The ingest stops on it, link-hub skips a
  claimed teacher and stops on a claimed hub (`scripts/lib/locks.mjs` →
  `claimedListings`). The owner adds their own from their account.
- **Never re-add what an owner removed** (owner, 30 Nov 2026): the ingest skips
  an item whose link matches a removed one once tidied (http/https, `www.`,
  trailing `/`, `#…`, tracking tags, case; a YouTube id, an Amazon ASIN), or
  whose title matches one removed from the same listing
  (`scripts/lib/removals.mjs`).

- **Item URLs are real pages** (owner, 11 Nov 2026): never a made-up `#fragment`
  or other URL part to keep two items apart (offering URLs are unique,
  `courses_url_unique`). Two items on one page: keep one, note the other in
  `left_out`. A proper fix is proposed in
  `docs/reports/2026-11-11-sprint-decisions-admin-routine.md`.
- **Contact** (owner, 11 Nov 2026): a Cloudflare-only email with no contact
  form, or a phone number or address alone, fails the contact rule: out.
- **Health rule** (owner, 12 Nov 2026; replaces the strict rule used from
  October to 12 Nov 2026, which left out far too much). **Allowed:** wellbeing
  language in the teacher's own words: stress, anxiety, sleep, pain relief
  through practice, relaxation, emotional and spiritual healing. **Not
  allowed:** claims to cure or treat diseases or medical conditions (e.g.
  cancer, immunity, chronic illness), or advice to replace medical care. Only
  an item making such a claim is left out; a teacher is skipped only when
  their work is mainly that. Naming a condition without such a claim is fine.
  Owner's rulings (12 Nov 2026): practice routines that name a condition stay
  in (arthritis, immune or blood pressure qigong, Tai Chi for Diabetes); COVID,
  coronavirus and pandemic items stay out; a cancer book or talk that claims
  to work on the disease stays out. A medical role (doctor, psychiatrist) is
  listed only for spiritual work they lead, such as a doctor who teaches
  meditation.
  Therapy-led work (psychotherapy, counselling) is a separate scope rule.
  `scripts/ingest.mjs` lists the words to check (`scripts/lib/health.mjs`);
  `review.py` uses the same list. The audit of what the old rule cost, and the
  restore: `docs/reports/2026-11-12-health-rule-audit.md`. The discovery
  emails' title filter (`readsAsHealthClaim`) stays broad until the solicitor
  answers (§ legal questions).
- **Videos are the teacher's most-viewed** (owner, 12 Nov 2026: the standing
  rule for every sprint), within the subject and quality rules: `node scripts/yt.mjs channel <ref> --top 25`
  lists them by YouTube view count.
- **At most 3 subjects per item**, each an existing slug in `subjects` (42,
  §17.3), most relevant first. Older rows have more; new rows don't.
- **Amazon links** are stored as `https://www.amazon.com/dp/{ASIN}` (the US
  store is primary). If an audit's ASIN is a UK-only edition, use the US
  edition's ASIN. The tag is added at display, never stored (§17.6).
- **Videos** are stored as `https://www.youtube.com/watch?v={id}`. Videos and
  books link to the healer by `healer_slug`; courses and free resources by
  `healer_id`.
- **Ascended Masters** (`ascended_master`) are people only (`individual`), no
  longer living, with a lifespan (`death_year`, and `birth_year` if known);
  nobody else gets a lifespan. They show in Timeless Teachers.
- **Archive rules** (teachers who have died; what decides how much goes in):
  - **Professional estates** (a foundation or family that runs the work):
    full content.
  - **Institution legacies** (the teaching lives on through an institution):
    link to the institution.
  - **Public-domain teachers:** fully free (free resources, not paid
    offerings).
  - **No-estate figures:** maximum curation discipline; only what is clearly
    genuine and well sourced.
  - **Alan Watts, Ram Dass and Thich Nhat Hanh: official channels only.**
    AI voice clones of them are everywhere on YouTube.
- **Homeopathy content rules** (every homeopathy ingestion; list what was
  excluded):
  - Exclude any item whose title or description names a disease or
    condition it claims to treat or cure (cancer, COVID, autism, asthma,
    arthritis, allergies, skin, pain…), and anything about vaccines.
  - Exclude courses or material that argue against conventional medicine or
    tell people to stop medical treatment (e.g. "Antibiotic Alternatives",
    "Drug-Free Family").
  - Exclude sponsored or brand videos (Boiron or other remedy makers).
  - Prefer philosophy, history, case-taking, education and practice
    material.
  - Where a person's own website is mainly a shop, link to their About page
    instead (website and booking links).
  - Bios too: no list of conditions homeopathy treated, no "PhD in cancer
    management"-style lines.
  - If very little of a homeopath passes, say so and hold them back.
  - Homeopathy pages carry the note **"Complementary to, not a replacement
    for, medical care."** In search results (since the start), and since
    23 Oct 2026 on the homeopathy subject page and on the profile of every
    teacher with the homeopathy subject, website and app
    (`web/utils/medicalNote.js`, `app/lib/core/safety/medical_note.dart`; the
    wording comes from `web/shared/emotion-safety.json`).
- **Email is required at ingestion** (owner, 31 Oct 2026): a published
  `contact_email` with its source URL, or failing that the contact-form URL
  (recorded in the plan). Management or agent addresses count; never guess
  or construct one. No email and no contact form: skip the person. Ascended
  Masters and estates are exempt.
  - **A centre's general inbox counts** (owner, 1 Nov 2026) only if the
    teacher founded or co-leads that centre (e.g. Joseph Goldstein and IMS,
    Mark Nunberg and Common Ground). A centre where they only teach doesn't
    count.
- **Blocked means skip** (owner, 1 Nov 2026): read each site's robots.txt
  first and skip anything it blocks. A page that refuses (403, 401, bot
  check, rate limit) is never retried under a different browser identity,
  user agent, header set, proxy or tool. Every research brief says so.
  - **A robots.txt that names Claude's agents blocks us** (owner, 5 Nov
    2026), even though our fetches identify as curl or WebFetch: a group
    naming ClaudeBot, Claude-User, Claude-Web or anthropic-ai with
    `Disallow: /` means the whole site is off limits, the same as Spirit
    Rock. (Squarespace's shared group, where those names sit with `*` above
    `Disallow: /config` and the like, blocks only those paths.) Known so
    far: bashar.org, thesecret.tv, cirak.com, highermind.com,
    bewholebehappy.com, nassimharamein.com, ymaa.com. A link to such a site
    is fine; nothing is fetched or taken from it.
- **Contact sources** (owner, 5 Nov 2026; `0039`): every published email is
  stored with the page it's on (`contact_email_source`), and every listing
  without one keeps its own contact form (`contact_form_url`). Ingestion
  writes both from the plan (`sprint.email_source`,
  `sprint.contact_form_url`). Clickable mailto buttons count as published;
  addresses only in hidden page data, meta tags or after a form is sent
  don't. A fan-club inbox doesn't count; company support, centre office,
  press and assistant inboxes do (centres only if they founded or co-lead
  them).
- **Whose inbox** (owner, 11 Nov 2026; `0048`): every contact email also
  records its recipient type (`contact_recipient_type`: `business`,
  `organisation`, `personal_business` for a named person's address at the
  business, `personal`, or `unknown`), on listings and publishers alike;
  publishers store their email's source page too. Plans set
  `sprint.contact_recipient_type` (publishers: `contact_email_source` and
  `contact_recipient_type`). At Outreach a missing source is a warning
  only, for every kind (owner, 11 Nov 2026; no backfill of older listings);
  channels, apps, organisations, schools and publishers need a business,
  organisation or personal-business inbox.
- **Base location** (owner, 3 Nov 2026): every living person, school and
  organisation gets the city and country they **publish** as their base
  (where they live or are based; a school or organisation: its headquarters
  or main campus), **whatever their availability**, so Near You can find
  people who teach online too. From their own site, hub profile or official
  socials, with that page in `location_source`. **City level only**, never a
  street address. A retreat venue or tour stop isn't a base. US, Canada and
  Australia: `"Town, State"`. Nothing published: `city`/`country` null and
  `no_public_base` saying why; never guess. The ingest refuses a new listing
  with neither, keeps city and country for every availability (until 3 Nov it
  dropped them for `worldwide`, which left most listings blank), and notes a
  town that isn't in `places` (a village: add a `place_aliases` row, §8.1
  `0033`). An existing listing's base goes in through `healer.update`
  (`city`, `country`) with `location_source`.
- **A resident teacher's own centre programmes count for them** (owner,
  4 Nov 2026). In the "too thin" test (about 3 items, a photo), a hub's or
  centre's programmes count at most once, **except** at a centre where the
  person is the resident teacher (or founded or co-leads it): there, each of
  their own current programmes counts as an item. Example: Gen Kelsang Wangpo
  at KMC Texas, Dallas. Every brief says so.
- **Shared offering links** (owner, 1 Nov 2026; migration 0031): the same
  offering URL may sit on more than one listing (one hub page for a
  programme several teachers lead), once per listing.
- **Bios must be original** (owner, 31 Oct 2026): written in our own words
  from research, never copied from a hub (Insight Timer, The Shift Network),
  a teacher's own site or anywhere else. Check: no run of 8 or more words
  matching the teacher's hub profile or own site. The same goes for item
  descriptions.
- Courses: `affiliate_status` `none`; free resources: `is_featured` only when
  the plan says `featured: true`. `is_active` keeps its default (true). A
  dated offering gets `start_date`/`end_date` so it drops off when it's over.

### 18.5 Publishing house ingestion

When the owner sends a **publisher record** (a publishing house, not a
healer): save it as `docs/content-audits/<publisher-slug>.md`, write the plan
`docs/content-audits/<publisher-slug>.json`, run the same script, insert on
dev, give the pages to check, stop. Live after their OK, as for healers.

```json
{
  "publisher": {
    "slug": "awaken-village-press", "name": "", "description": "",
    "website_url": "", "logo_url": "", "founded_year": null,
    "tier": "superhero|luminary|local_hero", "subjects": [], "contact_email": null,
    "authors": [{ "name": "", "healer_slug": "existing-slug or null", "note": "their book(s), where found" }]
  }
}
```

- **The publisher row** (`publishers`): name, slug, the record's bio as the
  description, website, logo, founding year (null when unpublished), subjects
  and tier. Publishers have no social-link columns. **Suggest** the tier
  (shown as Superstar / Shining Star / Rising Star, §17.1) for the owner to
  confirm; small independent presses are usually Rising Star (`local_hero`).
- **The logo:** prefer a **square or high-contrast logo** over a wide, pale
  banner. The script tries the site's app icon and largest favicon first
  (at least 150 px, roughly square; Wix images are asked for at 600 px), and
  only then the share image; if neither is usable it says so. Failing that,
  use the social profile picture or the press's own logo file by hand.
  Whatever the logo, the card and the page show it the same way: on a white,
  rounded, padded panel, contained and centred, never stretched
  (`web/components/PublisherLogo.jsx`; the app's `PublisherLogo` in
  `shared/widgets/cards.dart`). The card's meta line always has one line
  ("18 authors · Founded 1984", or "Independent press"), and a publisher
  with no books yet says "Their authors are joining Spiritpedia soon."
- **Authors:** find the press's authors from its own site (books, projects,
  testimonials) and catalogues (Bookshop.org blocks scripts and shows a bot
  check in the browser: don't try to get past it). For each, look for an
  existing healer; give the ones who exist their `healer_slug`, and the script
  links them (`publisher_healers`). Everyone else is listed as **not on
  Spiritpedia yet**, with their book: that list goes to the owner (each is a
  possible new healer, and the outreach starts there). A name the owner asks
  about that can't be found anywhere is reported as such, never guessed.
- `--rollback` deletes the links and the publisher it created.

### 18.6 Done so far

| Healer | Dev | Live |
| :--- | :--- | :--- |
| Neale Donald Walsch (existing) | 23 Oct 2026: 19 videos, 20 books, 14 offerings, 2 free resources | 23 Oct 2026, the same |
| Napoleon Hill (existing, Ascended Master) | 23 Oct 2026: 20 videos, 21 books, 7 offerings, 20 free resources; booking link removed, YouTube added, Google-thumbnail photo dropped. The 5 Napoleon Hill Institute offerings kept out (owner's decision) | 23 Oct 2026, the same |
| Samuel Hahnemann (new, Ascended Master) | 23 Oct 2026: 3 videos, 9 books, 19 free resources, no paid offerings (public domain: fully free). Left out: the Latin-only Fragmenta book, the weak 4th video, the third-party Organon text | 23 Oct 2026, the same |
| Homeopaths batch 1 (all new, `homeopaths-batch-1.md`): George Vithoulkas, Dr. Rajan Sankaran, Dr. Farokh J. Master, Joette Calabrese, Dana Ullman | 23 Oct 2026, under the homeopathy rules: 79 videos, 44 books, 29 offerings, 20 free resources | 23 Oct 2026, the same (all Luminary, confirmed) |
| Awaken Village Press (new publisher, §18.5) | 23 Oct 2026: the publisher (Rising Star, logo: their lotus icon), no authors linked (none on Spiritpedia yet; 10 listed as missing) | 23 Oct 2026, the same |
| Amanda Johnson (new, Rising Star; Awaken Village Press's founder, linked to the press) | 24 Oct 2026: 12 videos, 2 books, 2 offerings. Dropped 4 publishing-industry videos; held back the "Dear Human Child" launch video for its author; "Unbroken" launch moved to Gabriella Cacciatore | 24 Oct 2026, the same |
| Awaken Village Press authors batch 2 (new, Rising Star, linked to the press): Amron Bevels, Gabriella Cacciatore | 24 Oct 2026: Amron 17 videos, 2 books, 11 offerings (images from her store page; 3 Money Matrix sales videos and her 1:1 services held back); Gabriella 1 video (her book launch), 1 book, 1 offering (her own channel's 2 videos and her 1:1 coaching left out) | 24 Oct 2026, the same |
| Awaken Village Press authors batch 3 (new, Rising Star, linked to the press): Gayle Wilson (Bendigo, local and online), Amy Belair | 24 Oct 2026: Gayle 19 videos (7 weak Shorts swapped for the audit's 6 full-length videos), 1 book, 3 offerings; Amy 19 videos (the pregnancy-manifesting masterclass held back), 6 offerings, 1 free resource; The Priestess Transmissions stays under Amron (one healer per book); 27 Oct 2026: Amy added as its co-author on dev and live (0027) | 24 Oct 2026: Amy without the pregnancy-manifesting masterclass and her 7 dated readings and energy reports (evergreen only), so 12 videos; Gayle the same |
| Awaken Village Press authors batch 4 (new, Rising Star, linked to the press): Phil Williams, Marjorie Warkentin (Abbotsford, local and online) | 24 Oct 2026: Phil 13 videos, 2 books (no offerings or free resources; the sample PDF left out as a teaser); Marjorie 8 videos, 1 book, no website yet (hers is a Coming Soon page) | 24 Oct 2026, the same; Phil linked to the press, Marjorie not yet (the owner is confirming with Amanda; unlinked on dev too) |
| Awaken Village Press authors batch 5 (new, Rising Star, linked to the press): Jia Apple, Michael McGinnis | 24 Oct 2026: Jia 9 videos (Heal to Heal 1–8, The Every Day Oracle; her family videos left out), 3 books; Michael 1 video, 2 books (the Spanish edition left out) | 24 Oct 2026, the same (Jia's bio softened: "a life-threatening wound from a medical procedure") |
| Awaken Village Press authors batch 6 (new, Rising Star, linked to the press): Eva Dalak, Adi Kanda (Toronto, local and online) | 24 Oct 2026: Eva 19 videos, 1 book, 4 offerings (2 dated trainings, the Greece immersion); Adi 18 videos (with the Dear Human Child launch from Amanda's channel), 2 books, 3 offerings | 24 Oct 2026, the same |
| Shaka (new, Rising Star; Puerto Viejo, Costa Rica, local and online; shown without a surname) and Skies and Flora (new, Rising Star, a Channel until there's a School type: her yoga school) | 30 Oct 2026: Shaka 3 offerings (Foundations in Psychic Development and Empaths and HSP through the School of Intuition and Healing, the MP3 reading); Skies and Flora 10 videos from @skiesandflora (13 music videos and 5 dated readings left out), the 200hr Yoga Teacher Training (the BookRetreats price, from $5,350 with accommodation and meals). The forthcoming book left out. Skies and Flora's photo is from its own site, not the YouTube channel picture | 30 Oct 2026, the same |
| Reiki batch 1 (new, Luminary): Lisa Powers, Pamela Miles (New York City, local and online), Kathleen Prasad | 30 Oct 2026: Lisa 11 videos (7 more have embedding switched off, so they can't play here), 6 books, 6 offerings (the 4 Udemy courses use their Teachable thumbnails), 2 free resources; Pamela 14 videos (the 5 foreign-language versions and the 30-day challenge promo left out), 1 book, 6 offerings, the Reiki Timer app; Kathleen 20 videos, 13 books (Animal Reiki Tails Volume 1 left out: no listing), 6 offerings | 30 Oct 2026, the same |
| Reiki batch 2: Nathalie Jaspar (Local Hero, New York City), Torsten Lange (Local Hero, London), Melissa Crowhurst (Luminary), Bronwen Logan (Local Hero, Mount Tomah, Australia), Frans Stiene (Luminary, profile only); top-ups for Andrea Kennedy and Jillian (The Lune INNATE) | 30 Oct 2026: Nathalie 19 videos, 3 books, 3 offerings (her certification left out until her schedule is confirmed); Torsten 20 videos, 3 books, 12 offerings (past-dated workshops, the Mediumship workshop and the January Challenge left out); Melissa 17 videos (2 music videos left out, 1 can't be embedded), 17 books, 26 offerings; Bronwen 19 videos (the music video left out), 3 solo books, 21 offerings, the free Waka Wisdom Day 1; Andrea 1 video; Jillian 2 offerings. Removed under the health-claim rule: Jillian's "Reiki for Clearing Depression…" and "REIKI FOR WEIGHT LOSS" videos; "psychic surgery" taken out of her Reiki Level III description; "PLEASE READ BIO" taken off one title; Andrea's closed course Channel Your Divine Self removed (logs: `reiki-batch-2-fixes.<env>.json`). Frans's books 870, 871, 878, 879, 880 moved from Mikao Usui to him; Bronwen co-author on the Sourcebook and The Japanese Art of Reiki | 30 Oct 2026, the same |
| White Tiger Qigong (new School, Luminary, founded 2008) with Tevia Feng (founder, Luminary), Sarah Divine, Ariel Tang, Joanne Faulkner and Vince Sauter (instructors, Local Hero); Skies and Flora changed from Channel to School, Shaka linked as its founder (`white-tiger-qigong.md`, `*-content.json`) | 30 Oct 2026: White Tiger 20 videos, 11 offerings (membership, 6 certification tracks, 4 Vietnam retreats), 2 free resources; Tevia 2 books, the Prescription System (his teaching videos are on the school; no YMAA book on Amazon, only a DVD; 8 Trigram only as a Japanese Kindle edition, left out); Sarah 14 videos, 4 offerings; Ariel 13 videos, 4 offerings, 2 free resources (Egypt pilgrimage past); Joanne 20 videos, 2 books, 2 offerings, 2 free resources, YouTube corrected to @ChiFlowWithJo; Vince 14 videos, 2 offerings, 2 free resources, YouTube corrected to @vincesauter5290 ("Everyday All Day" not on Amazon). Left out under the health-claim rule: 13 videos, Joanne's Wise Women retreat, Parkinson's material and four courses. Isaac Osborne and Natalie Ramon on hold (no confirmed photo); Wendy Jones left out (location unverified) | 30 Oct 2026, the same |
| Hubs: The Shift Network changed from Channel to Organisation, its 16 teachers already on Spiritpedia linked (`the-shift-network-teachers.json`; Gregg Braden, Lynne McTaggart and Donna Eden left out, no faculty profile); its full faculty saved as the sprint pipeline (`the-shift-network-faculty.json`, 477 not yet on Spiritpedia). Frans Stiene's items (fresh research, `frans-stiene-content.json`) | 30 Oct 2026: Frans 19 videos, 4 books (Discovering Reiki; Your Reiki Treatment, the A–Z Reiki Pocketbook and the Reiki Techniques Card Deck with Bronwen Logan as co-author), 22 offerings (membership, 7 recorded courses, 2 online events, 13 dated in-person courses and retreats), 2 free resources (the Grounding Room left out: its page mentions recovery from illness). 9 of his videos moved from Mikao Usui to him; 3 under 2 minutes removed (log: `frans-stiene-videos.<env>.json`). Boho Beautiful and Breathe and Flow stay Channels | 30 Oct 2026, the same |
| Hubs: The Shift Network sprint 1, 100 new teachers from its faculty list (ranks 1–116), each linked "Teaches on The Shift Network" (Stephen Dinan and Devaa Haley Mitchell as founders); plans, logs, brief, progress and report in `docs/content-audits/shift-sprint-1/` (`REPORT.md`: tier evidence, email sources, every flag) | 31 Oct 2026: 1,072 videos, 209 books, 515 offerings, 98 free resources. Tiers from readable follower counts (mostly YouTube; Instagram/Facebook need a login): 15 Luminary, 85 Local Hero, of which 6 raised by the owner under the new editorial-stature rule (Matthew Fox, Richard Tarnas, Cyndi Dale, Philip Carr-Gomm, Robert Moss, Stephen Dinan). Email: 83 published, 14 contact form only, 3 none. 16 skipped: 11 mainly medical or condition-based, Diana Beaulieu and Martha Peterson (whole brand fails the health-claim rule), Liesel Fricke (shares everything with Rob Schwartz), Simon Sanud (nothing public), Megan SolarGlow (left out by the owner: conspiracy-theory content). Medical intuition, Medical Qigong, condition-named courses and already-started dated courses left out throughout; The Physics of Angels linked to Rupert Sheldrake as co-author | 31 Oct 2026, the same |
| Hubs: Insight Timer (new Organisation, Superhero by editorial stature, founded 2009; 2 offerings, 4 free resources), its 38 teachers already on Spiritpedia linked "Teaches on Insight Timer" with a "<Name> on Insight Timer" profile link each (plus legacy links for Thich Nhat Hanh and Ram Dass; Frans Stiene's already existed), and sprint 1: 97 new teachers from the claim-likelihood pipeline (ranks 1–116, `insight-timer-faculty.json`), each linked "Teaches on Insight Timer"; plans, logs, brief and progress in `docs/content-audits/insight-timer-sprint-1/`, report in `docs/reports/2026-10-31-insight-timer-sprint-1.md` | 31 Oct 2026: 757 videos, 84 books, 432 offerings, 195 free resources. Tiers by followers added together (§17.1, Insight Timer followers counted): 1 Superhero (Alex Elle), 20 Luminary, 76 Local Hero. Email: 75 published, 22 contact form. 22 not listed: 19 skipped (sleep-story or music brands, coaches with almost no spiritual teaching, too thin, or pages making medical claims: Carmen Ng, Mellisa Dormoy) and 3 dropped by the owner after review (Lisa Whatley, KC Gonzalez, Barbara Deyo; plans in `dropped/`). Insight Timer tracks never copied; courses listed as offerings at "Included in Member Plus". Owner fixes the same day (`owner-fixes-2026-10-31.mjs`, logged for rollback): Katherine Woodward Thomas (died 2026) moved to Ascended Master; Iyanla Vanzant's "Working Through Anxiety" and Healing Vibrations' "…For Sleep And Anxiety" removed. 67 Shift sprint-1 bios rewritten for original wording (§18.4) on both | 31 Oct 2026, the same |
| Hubs: Omega Institute (new Organisation, Superhero by editorial stature, founded 1977; 4 offerings, 3 free resources) and Commune (new Organisation, Luminary, ~925k followers; 3 offerings, 2 free resources); 20 teachers already on Spiritpedia linked (8 "Teaches at Omega", 12 "Teaches on Commune"); sprint 1: 58 new teachers (39 from Omega's current faculty, ranks 1–52 of `omega-institute-faculty.json`; 19 from Commune, ranks 1–25 of `commune-faculty.json`), each linked to its hub (Mimi Kuo-Deemer to both; Robert Peng, Ken Cohen and Michael B. Beckwith also to The Shift Network); plans, logs, briefs and progress in `docs/content-audits/omega-sprint-1/` and `commune-sprint-1/`, reports `docs/reports/2026-10-31-omega-commune-sprint.md` and `…-live.md` | 31 Oct 2026: 503 videos, 152 books, 243 offerings, 67 free resources. Tiers by followers added together (§17.1): 2 Superhero (Asha Nayaswami, Michael B. Beckwith), 16 Luminary (overrides: Mark Nepo, Swami Sarvapriyananda, Richard Rudd by editorial stature; Eoin Finn by student count), 40 Local Hero. Email: 48 published, 10 contact form. 19 not listed: 18 skipped (health claims, mainly therapy or coaching, too thin, or no contact route; Sebene Selassie and Will Kabat-Zinn publish no contact) and Preethaji left out by the owner. Omega's 67 past-faculty matches listed, not linked. DailyOM not started (Ziff Davis permission). Owner fixes (`owner-fixes-omega-commune-2026-10-31.mjs`, dev; live from the updated plans): Omega to Superhero, Eoin Finn to Luminary, Prem Rawat's name out of Janet Stone's bio. Strict health rule: condition-framed items left out throughout | 31 Oct 2026, the same |
| Hubs: Kripalu Center for Yoga & Health (new Organisation, Superhero by editorial stature; 10 offerings incl. 6 house retreats, 2 free resources), Esalen Institute (new Organisation, Superhero by editorial stature, founded 1962; 8 offerings, 3 free resources) and 1440 Multiversity (new Organisation, Luminary, founded 2017; 4 offerings, 3 free resources); 19 teachers already on Spiritpedia linked as current faculty (11 Kripalu, 8 Esalen); the retreat-centre hubs sprint: 100 new teachers (79 from Kripalu's current faculty, ranks 1–118 of `kripalu-faculty.json`; 21 from Esalen, ranks 201–235 of `esalen-faculty.json`; none from 1440, whose faculty is staff only), each linked to its hub (Erika Gagnon, Mark Coleman, Jovinna Chan, Hawah Kasat to both); plans, logs, brief and progress in `docs/content-audits/retreat-hubs-sprint-1/`, reports `docs/reports/2026-11-01-retreat-hubs-sprint.md` and `…-live.md` | 1 Nov 2026: 622 videos, 130 books, 423 offerings, 79 free resources. Tiers by followers added together (§17.1): 1 Superhero (Dr. Amanda Hanson), 12 Luminary (overrides: Chungliang Al Huang, Tenzin Wangyal Rinpoche, Mirabai Starr by editorial stature; James Baraz by student count), 87 Local Hero. Email: 85 published (decoded Cloudflare/JS addresses count, owner), 15 contact form. 51 not listed: 47 skipped (too thin, strict health rule, mainly therapy or clinical, no contact route, 8 not current faculty) and 4 left out by the owner (Masood Ali Khan, Marysia Miernowska, Leah Diamond, Stacia Butterfield; plans in `dropped/`). Past faculty listed, not linked (Kripalu 27, Esalen 22, 1440 17). Owner fixes (`owner-fixes-retreat-hubs-2026-11-01.mjs`, logged): James Baraz to Luminary, Lorelei Chang's YouTube avatar dropped (twin sister), Chungliang Al Huang co-author on Tao: The Watercourse Way. The Subtle Body: nothing to move (book 1180 is Cyndi Dale's own Encyclopedia; Simon Cox's Genealogy is a separate book). No dated item had passed | 1 Nov 2026, the same |
| Content run (README §18.7, 1 Nov 2026): 98 new teachers. Leftovers Russ Hudson and Raj Balkaran; Esalen ranks 236–254 (10) and Commune 26–34 (3); Spirit Rock skipped (robots.txt blocks Claude agents); Insight Meditation Society as a new Organisation hub (Luminary by editorial stature, owner confirmed; 9 offerings, 3 free resources; Sharon Salzberg linked as founder; 18 current teachers plus Joseph Goldstein as founder; 4 past faculty listed, not linked); Insight Timer sprint 2 top-up (64, ranks 117–262, pipeline extended to rank 312 in `insight-timer-faculty-extension.json`). Tracker `content-run-2026-11-01.json`; plans, briefs and progress in each sprint folder; report `docs/reports/2026-11-01-content-run.md` | 1 Nov 2026: Tiers: 1 Superhero (Sah D'Simone), 9 Luminary (Russ Hudson and Joseph Goldstein by editorial stature, owner confirmed), 88 Local Hero. Owner decisions the same day: Nandhiji, Whitney Durrant, Rachel Lewis rolled back; Kerri Kelly, Rachel Ricketts, Catherine Ingram left out (activism or climate-conspiracy); Steven Webb added; Devon & nico Hase made a couple listing; Fred Haas's recovery-coaching sentence removed; Renée Rotkopf's AI chatbot left out; Goldstein added as co-author of Seeking the Heart of Wisdom (`content-run-fixes-2026-11-01.mjs`, logged). Shared offering links allowed (ingest change; migration 0031) | IMS hub and Sharon Salzberg's founder link live 1 Nov 2026; the 98 teachers live 2 Nov 2026 (`content-run-2026-11-01-live.py`, each logged for rollback; 100 hub links), and the Goldstein co-author fix. Migration 0031 run by the owner on dev and live (2 Nov 2026); the 18 shared offerings (16 teachers) then added on both |

| Regional Sprint A, UK, Ireland and Western Europe (`uk-europe-1`, after the location audit; the plan in `docs/reports/2026-11-03-regional-coverage.md`): 25 new teachers with a published base in a gap city (Barcelona, Amsterdam, Cardiff, Belfast, Dublin, Galway, Brighton, Oslo, Stockholm, Helsinki, Vienna, Cologne, St. Gallen, Nidau, Bordeaux and the Dordogne, Findhorn, Shropshire, Hebden Bridge; Gordon Smith UK only). Queue, brief, skips and per-teacher detail in `docs/content-audits/uk-europe-sprint-1/` (`REPORT.md`), report `docs/reports/2026-11-03-uk-europe-sprint-1.md` | 3 Nov 2026: 138 videos, 37 books, 68 offerings, 60 free resources, 10 hub links (IMS, Insight Timer). 3 Luminary by editorial override (John Philip Newell, Stephen Batchelor; Gordon Smith raised by the owner, 23 books and 1M+ sold, `owner-fixes-uk-europe-2026-11-03.mjs`, logged), 22 Local Hero. Owner kept Stephen Batchelor (retired from courses; talks and books) and Lisette Schuitemaker; Bordeaux for the Batchelors and Gordon Smith with no town accepted. Email: 18 published, 7 contact form. 32 skipped (mostly no published base or no contact route; health rule; too thin), Sarah Gregg dropped (health rule). `0034` run by the owner on dev (53, 366, 2) | 3 Nov 2026, the same (`0034` on live first, 53, 342, 2); 24 with a place for Near You, Gordon Smith country only |
| Regional Sprint A2, city first (`uk-europe-2`; the cities Sprint A left empty): 22 new teachers, at least one in or beside each of Birmingham, Nottingham, Sheffield (Bakewell), Manchester, Leeds, Liverpool, Glasgow, Edinburgh (Penicuik), Cork, Berlin, Copenhagen, Paris (and Montreuil), Lisbon (and Almada). Folder `docs/content-audits/uk-europe-sprint-2/` (brief, queue of 83 leads, skips, `REPORT.md`), report `docs/reports/2026-11-03-uk-europe-sprint-2.md` | 3 Nov 2026: 103 videos, 14 books, 80 offerings, 38 free resources, 11 Insight Timer links. 2 Luminary by count (Shai Tubali, John Butler), 20 Local Hero. Email: 20 published, 2 contact form. 59 skipped (no own site or contact, mainly therapy or fitness, health rule, no base in the city, robots.txt blocks). Owner decisions (`owner-fixes-uk-europe-2-2026-11-03.mjs`, logged): Steve Taylor Luminary by editorial stature; Adam Dacey's website_url and booking_url empty while mindspace.org.uk is hacked (tell him); Wendy Moran dropped (rolled back on dev, plan in `dropped/`). Ani Rinchen Khandro waits: edinburgh.samye.org's firewall refuses the ingest's honest user agent, so her only photos can't be checked (blocked means skip) | 3 Nov 2026: 21 teachers (Wendy Moran out), the same as dev; `0035` run by the owner on dev and live (54, 388, 2; 54, 366, 2); all 21 have a place. 3 Luminary, 18 Local Hero |
| Regional Sprint B, city first (`regional-b-1`): US interior and South, Canada, Australia. 25 teachers in or beside Chicago, Detroit, Indianapolis, Pittsburgh, St. Louis, Columbus, Houston, Nashville, Charlotte, Kansas City, Phoenix, Montréal, Winnipeg and Perth; nobody yet in Dallas, San Antonio, Tampa, Edmonton, Brisbane/Gold Coast or Adelaide (top-up, 4 Nov 2026: Julie Peters, Edmonton, on dev; the other five cities still empty, leads in `leads/`). Folder `docs/content-audits/americas-oceania-sprint-1/` (brief, queue of 85 leads, skips, `REPORT.md`), report `docs/reports/2026-11-03-sprint-b.md` | 3 Nov 2026 on dev; **live 4 Nov 2026** after `0036` (owner, dev and live) and the owner's OK. 115 videos, 9 books, 68 offerings, 37 free resources, 5 Insight Timer links. 1 Luminary (Ajahn Brahm, editorial override, confirmed by the owner), 24 Local Hero. Owner decisions: Andrea Belzer dropped (her depossession page claims physical healing, as with Carmen Ng; rolled back on dev, plan in `dropped/`); Anne Carolyn Klein's Kindle ASINs accepted (linked from her centre); everything else kept as researched; Allison DuBois stays out. Yoga Alliance and ICRT directories not used (terms unconfirmed) | Live |
| Regional Sprint C, city first (`regional-c-1`): South Africa, India, Singapore, Dubai. 11 new teachers in Cape Town, Durban, Rishikesh, New Delhi, Mumbai, Bengaluru, Singapore and Dubai; nobody yet in Johannesburg, Pretoria, Mysuru or Pune. Folder `docs/content-audits/africa-asia-sprint-1/` (brief, helpers' `leads/`, skips, `REPORT.md`), report `docs/reports/2026-11-04-sprint-c.md` | 4 Nov 2026, with the Sprint B top-up: 12 on dev (11 + Julie Peters), 74 videos, 6 books, 41 offerings, 7 free resources, 1 Insight Timer link; all Local Hero; email 11 published, 1 contact form. No migration (every base matches a place). Danielle Van de Velde (Singapore) held: her site refuses the ingest's honest user agent for photos, as with Ani Rinchen Khandro. Directories, listings sites and South African and Indian associations not used. **Live 4 Nov 2026** after the owner's OK: Swami Sukhabodhananda and Ira Trivedi raised to Luminary by editorial stature (`owner-fixes-sprint-c-2026-11-04.mjs` on dev); Anand Mehrotra stays Local Hero; Duncan Rice and Wendy Chan kept; Acharya Prashant and Nancy Zabaneh stay skipped; John de Ruiter confirmed out. New rule (§18.4): a resident teacher's own centre programmes count for them, so Gen Kelsang Wangpo (KMC Texas, Dallas) was added on dev and live. Danielle Van de Velde and Ani Rinchen Khandro were to be added with photos the owner saved; on 4 Nov the owner left them out for now | Live |
| Hubs sprint 2 (`hubs-2`; owner, 4 Nov 2026, target about 100): Hollyhock and the Findhorn Foundation as new Organisations (Luminary by editorial stature, owner to confirm), 4 existing teachers linked (Jeff Warren; John Philip Newell, Jilani Cordelia, Lisette Schuitemaker); 14 new teachers (5 Hollyhock, 1 Findhorn, 8 from The Shift Network's pipeline, current Shift faculty confirmed from their own sites because theshiftnetwork.com returns 403 to us). Evolving Wisdom and Craig Hamilton planned, not inserted (no photo we may use). Mindvalley and Humanity's Team on hold (terms forbid commercial use without written permission). Folder `docs/content-audits/hubs-sprint-2/` (brief, queue, 75 skips, `REPORT.md`), report `docs/reports/2026-11-04-hubs-sprint-2.md`; needs `0037` | 4 Nov 2026 on dev: 83 videos, 6 books, 53 offerings, 15 free resources (teachers), plus the hubs' 16 offerings and 6 free resources; all 14 Local Hero. **Live 4 Nov 2026** after `0037` (owner: dev 58, 438, 2; live 58, 425, 2, then 58, 439, 2 after the insert) and the owner's OK: both hubs Luminary by editorial stature (confirmed); Craig Hamilton added on dev and live without the hub link; Evolving Wisdom left out; the left-out items stay out; Jeralyn Glass, Jamie Butler, Martha Jo Atkins and Laura Inserra kept; thin pages kept. Jean Houston (died 16 May 2026) to be added as an Ascended Master. Danielle Van de Velde and Ani Rinchen Khandro left out for now (owner) | Live |
| Pipelines sprint 1 (`pipelines-1`; owner's rule change of 4 Nov 2026, §18.7): The Shift Network's saved faculty list (67 re-runs of hubs sprint 2's skips, then ranks 301–454) and Insight Timer's extension list, each researched from their own site. 106 planned and put on dev; after the owner's decisions (5 Nov) **101 live**: 23 linked "Teaches on The Shift Network" (own site names Shift), 27 "Teaches on Insight Timer", 1 Omega. Dropped (rolled back on dev, plans in `dropped/`): Nandhiji (do not revive, §18.7), Jacob Liberman, Stephen Gray, Kylee O'Donnell. Held: Catherine Ingram, Doniel Katz (content), Mahasukha (photos unconfirmed; rolled back on dev), Bodhipaksa, Deng Ming-Dao, Theresa Cheung (photos the ingest can't load). Paul Levy kept without The Madness of George W. Bush. Jean Houston (Ascended Master) planned, waiting for a usable photo. Open Library blocked for us (human-verification page): the ingest no longer calls it; books carry their ISBN from the teacher's or publisher's page (kept, owner 5 Nov). The ingest's image lookup now refuses off-limits hosts (it had fetched Shift course pages; 7 images replaced on dev, 3 on live on 5 Nov). Folder `docs/content-audits/pipelines-sprint-1/` (brief, leads, 182 skips, `REPORT.md`), report `docs/reports/2026-11-04-pipelines-sprint-1.md`; `0038` run on both | Live 5 Nov 2026: 522 videos, 96 books, 433 offerings, 138 free resources; 1 Superhero (Krishna Das), 6 Luminary (Marie Diamond, Robert Holden, Jean Shinoda Bolen, Andrew Harvey by editorial stature; Sonia Choquette, Ken Honda by count), 94 Local Hero; email 73 published, 28 contact form. Check row 69, 494, 2 on dev and live | Live |
| Pipelines sprint 2 (`pipelines-2`; owner, 5 Nov 2026, §18.7 rule): the rest of both saved lists, Shift and Insight Timer in turn (Shift ran out at rank 234), 431 leads, each researched from their own site. 80 put on dev; after the owner's decisions (6 Nov) **81 live** (46 Shift, 35 Insight Timer): 13 linked "Teaches on The Shift Network" (own site names Shift), 35 "Teaches on Insight Timer", 1 Omega. Eli Jaxon-Bear added on the owner's word from leela.org only (leelaschool.org blocks ClaudeBot). Held and left out (owner): Ken Page, John Ryan, Sharon Smith (photo hosts drop the ingest's connection), Catherine Andrews, Natasja Pelgrom (psychedelics), Jamie Wozny (health), Ihsan Alexander (political). Ruth King stays skipped (race-centred, same line as Rachel Ricketts). 343 skips. Short of 100 because the parked Insight Timer names rarely have a contact route and more sites block us. Cirak, Giovanni Dienstmann and Grace Bryant left as they are (owner). The three "miscredited" books were false alarms from the ingest's title check (now exact main-title match). Folder `docs/content-audits/pipelines-sprint-2/` (brief, runner, leads, skips, `REPORT.md`), report `docs/reports/2026-11-05-pipelines-sprint-2.md`; `0040` run on both | Live 6 Nov 2026: 489 videos, 109 books, 296 offerings, 117 free resources; 6 Luminary (Steve Nobel, Jason McGrice by count; Dan Siegel, Amit Goswami, Michael Berg, Ken Wilber by editorial stature, confirmed), 75 Local Hero; email 64 published, 17 contact form. Check row 85, 541, 2 on dev and live | Live |
| Pipelines sprint 3 (`pipelines-3`; owner, 6 Nov 2026, §18.7 saved lists): IMS (all 91), then title-screened chunks of Sounds True (names only) alternating with Kripalu, Esalen and Omega past faculty (Omega's 948 saved names; eomega.org never fetched). Ranks 1–311 of 2,652 researched; 110 on dev, then after the owner's decisions (6 Nov) **110 live** (46 Sounds True, 23 Kripalu, 19 IMS, 16 Esalen, 6 Omega); hub link only where the teacher's own site names the hub (12 IMS after the owner removed Alexis Santos's and Ronya Fakhoury Banks's, which rested on teacher training only; 10 Esalen, 10 Kripalu, 8 Omega). Left out (owner): 8 for content (Marci Moberg, Miles Neale, Will Johnson, Erika Rosenberg for psychedelics; Margot Anand, Sai Maa, Wu De, Starhawk) and 14 for photos only, for now. 179 skips, all kept; don Jose Ruiz's two events added to don Miguel Ruiz's listing (`don-miguel-ruiz.jose-ruiz-events.json`). JoAnna Hardy made co-author of *Teaching Mindfulness to Empower Adolescents* (book 1735 dev, 1763 live). **Sounds True publisher links:** every teacher with a book whose ISBN-10 is in a Sounds True prefix (1-59179, 1-62203, 1-64963, 1-68364; each confirmed by our own book descriptions that say "published by Sounds True") is linked in `publisher_healers`: 66 teachers from 105 books, 56 new links on each database (log `sounds-true-publisher-links.<env>.inserted.json`); the 6 older links without a listed Sounds True book were left. Owner follow-up (6 Nov): 4 more linked from the older Sounds True prefixes 1-56455 and 1-60407 (Christine Stevens, Silvia Nakkach, Dana Ullman, Michael W. Taft; 76 linked on each database); Oren Jay Sofer added as the book's second co-author; don Miguel Ruiz's three Google thumbnails replaced with the solo portrait from his own teacher page (log `don-miguel-ruiz.photo-2026-11-06.json`; the site's share card is a group photo, so not used). The ingest's image lookup now reads robots.txt on every host (f3609da). Folder `docs/content-audits/pipelines-sprint-3/`, report `docs/reports/2026-11-06-pipelines-sprint-3.md`; `0041` run on both | Live 6 Nov 2026: 8 Luminary (Colette Baron-Reid, Travis Eliot, Shefali Tsabary, Kyle Cease by count; Julia Cameron, Rick Hanson, Thomas Moore, Elizabeth Lesser by stature, confirmed; Laura Day stays Local Hero), 102 Local Hero; email 78 published, 32 contact form. Live has 1,013 listings (988 teachers). Check row 92, 605, 2 on dev and live | Live |
| Night sprint (`night-1`; owner, 9 Nov 2026, §18.7 sprint queue; run overnight with no questions): practice centres as organisations with their teachers linked (ranks 1–46), apps (47–82; Headspace kept, Calm allowed with no health claims but skipped: calm.com 403), Quantum-Touch practitioners from the official directory (names only; robots.txt allows, Crawl-delay 3; ranks 83–140, then paused for low yield, 141–487 still queued), and yoga schools, one per target city across 40 cities (501–540). **66 on dev** (31 centres with 82 teacher links, 9 apps, 11 Quantum-Touch, 15 yoga schools; Kino MacGregor linked as founder of Miami Life Center), 18 held for the owner. Search, subject and location gap check first (report only, `docs/reports/2026-11-09-search-subject-location-gaps.md`). Ingest fixes: Crawl-delay honoured (a746515); YouTube channel and consent pages never requested (aa6f385). Folder `docs/content-audits/night-sprint-2026-11-09/` (decisions in `for-you-to-decide.md`), report `docs/reports/2026-11-10-night-sprint.md`; `0042` run on both. **Owner's decisions (10 Nov):** 11 dropped (none had been inserted); Tergar relisted as an organisation (`tergar`); Dalai Lama added (teachings only); The Way's and the Sadhguru App's items merged into Henry Shukman's and Sadhguru's listings; the Mountain Stream guest-talk links removed; Lama Dvora unpublished on live (insert rolled back, row kept in `lama-dvora.live-row-2026-11-10.json`). **Live 10 Nov 2026: 103 new listings** with the pipelines continuation below, 105 teacher links. Report `docs/reports/2026-11-10-night-sprint-decisions.md` | Tiers redone 10 Nov 2026 with the YouTube Data API (`night-sprint-2026-11-09/tiers-2026-11-10.json`): Dalai Lama, Vedanta Society of New York, Plum Village App, Monroe Institute, Vedanta Society of Southern California and Hallow to Luminary on dev and live; the other 97 Local Hero | Live |
| Pipelines sprint 3, continued (`pipelines-3`, same night): ranks 312–431 (Omega chunks skipped, as the 9 Nov message named Kripalu and Esalen only). **36 on dev** (22 Kripalu, 11 Sounds True, 3 Esalen), 6 held (the Dalai Lama for politics; Yongey Mingyur Rinpoche and Aaravindha Himadra for emails decoded from Cloudflare protection; Itzhak Beery for psychedelics; Bodhi Be and Ally Bogard for photos). "Unsure" Sounds True chunks yield almost nothing (1 of 20; 0 of 16); 4 names left in 412–431. Same report; live with the night sprint on 10 Nov 2026 (the Dalai Lama added there) | All Local Hero | Live |
| Big content sprint (owner, 10 Nov 2026; `night-1` and `pipelines-3`, run with no questions): Sounds True's last 4 names and Judith Hanson Lasater, Quantum-Touch 141–360 (then **parked**, §18.7), Omega own-site ranks 312–571 and 45 screened "unsure" names, YouTube channels read through the Data API (`scripts/yt.mjs`; hosts of 2+ teachers, well-known, practice centres, listed teachers' centres, non-English, Asia and faith communities; leads 601–1512), and yoga schools from lineage lists (Sivananda, the Sharath authorised-teacher list, Iyengar UK, France, Switzerland, Denmark, Chile; leads 701–1616). **157 on dev** with 38 teacher links; held plans not inserted. Eye of Wisdom out; Bodhi Be in with his channel avatar; Ally Bogard still held. Leads in `night-sprint-2026-11-09/leads/`, report `docs/reports/2026-11-10-big-content-sprint.md` | From YouTube subscribers (Data API) per §17.1. Owner's decisions 11 Nov 2026: Luminary on stature for Judith Hanson Lasater, Satish Kumar, Tricycle, Mindful, Udbodhan, Arsha Vidya Paramparā (and the Institute of Noetic Sciences, live); 14 held plans dropped (`night-sprint-2026-11-09/dropped/`); Belur Math in with its YouTube avatar; Barbara Süss added; channels added to Alan Finger (ISHTA Yoga), Jeannie O'Neill (Yoga Farm Ithaca), Eli Jaxon-Bear (Leela); `0043` place aliases written. Report `docs/reports/2026-11-11-sprint-decisions-admin-routine.md` | **Live 11 Nov 2026: 160** (the 157, Belur Math, Bodhi Be, Barbara Süss) with 40 teacher links; live has 1,275 listings |
| Night sprint, 11–12 Nov 2026 (`night-1`, ranks 1801–2330; run with no questions, §20): centre networks' own lists (Kwan Um, Plum Village, Forest Sangha, Vedanta Societies, Chinmaya, Inayatiyya, Diamond Sangha, KTC, Drikung, Sakya, Ligmincha, Dzogchen Community, Divine Life Society, Sri Aurobindo, Ramana, WCCM, NZ and Victoria Buddhist councils), the Italian Buddhist Union's members through the YouTube Data API, and yoga lineage lists (Iyengar NL/IT/IE/CA/NZ, Integral Yoga, Ananda Sangha India, the Sharath list). 319 leads: **112 on dev and live**, 39 held, 168 skipped; 3 teacher links (Tenzin Wangyal Rinpoche, Swamini Svatmavidyananda, Swami Viditatmananda). Megan Riley also live (owner OK on the photo). Place aliases in 0049 (not run). Report `docs/reports/2026-11-11-night-sprint.md` | All Local Hero (YouTube Data API counts where a channel is linked; none over 100k) | **Live 11 Nov 2026: 112** with 3 teacher links; live has 1,388 listings |
| Night sprint, 12–13 Nov 2026 (`night-1`, ranks 3001–3411; run with no questions, §20): first the health-restore queue (287 leads skipped or held under the old health rule, re-judged under the narrow rule, owner 12 Nov), then the owner's queued names (Pir Zia Inayat Khan in; Gabriella Giubilaro held for her photo; Geoff Dawson and Shirley Daventry French skipped), the retry queue (Buddhist Society of Western Australia in), and centre lists (FPMT; Soto Zen Buddhist Association). 400 leads: **117 on dev and live**, 32 held (plus 5 retry plans still held), 245 skipped; 3 teacher links (BSWA → Ajahn Brahm, Ajahn Brahmali, Ajahn Canda). Ingest fix: a failed photo check no longer empties a plan's photo list. Eight sites drop the ingest's own user agent (held; owner's call). Place aliases in 0051 (not run). Report `docs/reports/2026-11-13-night-sprint.md` | BSWA Luminary (YouTube 223,000, Data API); the rest Local Hero | **Live 13 Nov 2026: 117** with 3 teacher links; live has 1,521 listings |

### 18.7 Hub-by-hub sprints (the standard method)

Content sprints go **hub by hub** (owner, 30 Oct 2026). Pick a hub (a
school, an organisation or a channel), then:

1. **Type.** Decide what it is (School, Organisation or Channel, §17.11) and
   change it if needed: a plan with `"update": { "entity_type": … }`.
2. **Who teaches there.** Research its founders and teachers from its own
   pages (faculty, instructors, teacher trainings, current courses), ranked
   newest and most active first. Save the full list in
   `docs/content-audits/<hub>-faculty.json`: it's the pipeline for later
   sprints (example: `the-shift-network-faculty.json`, 477 not yet on
   Spiritpedia).
3. **Link those already listed** (schools and organisations only): a links
   file `docs/content-audits/<hub>-teachers.json` and
   `node scripts/link-hub.mjs <file> --env dev|live [--insert|--rollback]`.
   Weak links (no profile, a one-off talk years ago) are left out.
4. **Add the missing ones with full content, never empty profiles**: each a
   normal ingestion (§18.1–18.4) with `teaches_at` in their plan, so they
   arrive linked and with their videos, books, offerings and free resources.
   Work down the pipeline in order; a teacher with no confirmed photo waits.
5. **The hub's own content** (its videos, offerings, free resources), under
   the same rules. A teacher's teaching that's published on the hub's channel
   goes on the hub, not on both.

As always: dev first, the owner checks on localhost, then live after an OK.

**The two big pipelines: The Shift Network and Insight Timer** (owner's rule
change, 4 Nov 2026; replaces "current faculty only" for these two lists):
- **Being on the saved list counts.** Anyone on The Shift Network faculty
  list saved on 30 Oct 2026 (`the-shift-network-faculty.json`), or on the
  Insight Timer lists (`insight-timer-faculty.json`,
  `insight-timer-faculty-extension.json`), may be added. There is no
  current-faculty check.
- **Research each from their own website** (and their own channel, books
  and publisher pages). **Never theshiftnetwork.com** (it refuses us with
  403).
- **"Teaches on The Shift Network"** is linked only where the teacher's own
  site mentions The Shift Network. Otherwise they're listed without it.
- **Insight Timer:** never skip a teacher because their profile loads
  empty. Use the names we already have and research from their own site.
  They're linked "Teaches on Insight Timer" as in sprint 1.
- **All other rules stay:** a published email or contact form, the health
  rule, a published base, photos, and original bios (§18.4). First run:
  `docs/content-audits/pipelines-sprint-1/` (4 Nov 2026).

**More saved lists** (owner, 6 Nov 2026). The lists saved on 6 Nov 2026 in
`docs/content-audits/lead-sources-2026-11-06/` count the same way, under
the same rules:
- **Past faculty count.** Kripalu, Esalen, IMS (Insight Meditation
  Society) and Hollyhock: being on the saved list is enough, with no
  current-faculty check.
- **Omega:** only the 948 newer names (`/people/` URLs) in the saved list.
  **Never fetch eomega.org** (it has refused us with 403 since 6 Nov 2026).
- **Hub link** ("Teaches at Kripalu", Esalen, IMS, Hollyhock or Omega) only
  where the teacher's own site names that hub. Otherwise they're listed
  without it.
- **Research each from their own website.** Kripalu, Esalen, IMS
  (dharma.org) and Hollyhock person pages may be read where robots.txt
  allows them, to confirm who someone is.
- **Sounds True:** its author list is used as names only. Nothing is
  copied, no Sounds True page is linked, and soundstrue.com isn't fetched
  for research.
- **Hay House:** left out (robots.txt answered 503 on 6 Nov 2026).

First run: `docs/content-audits/pipelines-sprint-3/` (6 Nov 2026).

**Do not revive** (owner, 5 Nov 2026; a database list since 20 Nov 2026,
migration 0055). These were removed by the owner and are never researched,
planned or added again, from any list or hub. Their old plans stay in
`dropped/` folders as a record only. Every brief says so; a lead with one of
these names, slugs or websites is skipped on sight.
- **The list itself** is the `do_not_revive` table, shown in Admin → Outreach
  → **Never again**. The owner adds to it with Delete → "Removed at owner's
  request — never re-add" on the listing. `node scripts/dev-names.mjs` writes
  it beside the names list (`<out>.do-not-revive.json`) for the helpers;
  `scripts/ingest.mjs` refuses a plan that matches it, and the database
  refuses the insert (same slug, name or website).
- On it on 20 Nov 2026:
  - **Buddhist Society of Western Australia (BSWA)** (removed 20 Nov 2026 at
    their request; `admin@bswa.org` is do not contact. Whether Ajahn Brahm,
    Ajahn Brahmali and Ajahn Canda stay is waiting for BSWA's answer);
  - **Nandhiji** (dropped 1 Nov 2026, again 5 Nov: probable bought growth,
    healing claims);
  - **Devon Kerns** (dropped 1 Nov 2026: mainly a life and leadership coach);
  - **Ipek Williamson** (dropped 1 Nov 2026, on fit).

**Do not contact** (owner, 20 Nov 2026; migration 0055): addresses
Spiritpedia never emails again, whatever listing shows them, in the
`do_not_contact_emails` table (Admin → Outreach → Never again). Never put
one in a plan: the ingest refuses it, and the database clears it from any
listing.

**The hub queue: future hubs** (owner, 31 Oct 2026). **Rotate** between hubs
rather than taking too many teachers from one source too soon. The Shift
Network and Insight Timer sprints carry on in between these. In order:

1. **DailyOM:** mostly Local Heroes. **On hold: needs written permission**
   (owner, 31 Oct 2026). DailyOM is owned by Ziff Davis, whose robots.txt
   forbids automated scraping, data sets and commercial use without written
   permission (licensing@ziffdavis.com). Nothing was taken from it. Check
   every hub's robots.txt and terms before starting.
2. **Omega Institute:** faculty and retreats. Sprint 1 live (31 Oct 2026):
   current teachers only (a 2026–27 workshop or an open livestream); past
   faculty listed in `omega-institute-faculty.json`, not linked.
   **6 Nov 2026: eomega.org now answers our page fetches with 403** (its
   sitemap still loads): blocked, so nothing more is read from it. Lead
   counts for all hubs, Sounds True and Hay House (503, blocked) are in
   `docs/reports/2026-11-06-lead-sources-plan.md`.
3. **Commune** (onecommune.com). Sprint 1 live (31 Oct 2026); ranks 26–34
   done in the 1 Nov content run. Health-category courses never listed.
4. **Kripalu, Esalen, 1440 Multiversity.** Live (1 Nov 2026): Kripalu and
   Esalen Superhero by editorial stature, 1440 Luminary; current faculty
   only, past faculty listed in each `<hub>-faculty.json`, not linked. 1440
   no longer runs programmes led by outside teachers, so it gave none.
   Esalen ranks 236–254 done in the 1 Nov content run.
5. **Spirit Rock and Insight Meditation Society.** Spirit Rock skipped: its
   robots.txt blocks Claude agents (1 Nov 2026), so never fetch spiritrock.org.
   IMS: hub and 20 current teachers in the 1 Nov content run (ranks 1–40 in
   `meditation-hubs-sprint-1/progress.json`); Shelly Graf, Narayan Helen
   Liebenson and Matthew Hepburn may now qualify under the centre-inbox rule
   (§18.4).
6. **Mindvalley: on hold, needs written permission** (terms checked 4 Nov
   2026): use of the site is for personal, non-commercial purposes only;
   links are welcome only to its main landing pages; anything beyond basic
   linking, and use of its name, needs prior written authorisation. Nothing
   taken from it.
7. **Humanity's Team: on hold, needs written permission** (terms checked
   4 Nov 2026, the Terms of Use PDF linked from humanitysteam.org): its
   websites may not be used for any commercial purpose without written
   approval, and unauthorised linking is prohibited. Nothing taken from it.
   **Evolving Wisdom:** its terms forbid copying its content only (as with
   Commune), so it's used, with nothing copied. Hubs sprint 2 (4 Nov 2026).
8. **Findhorn Foundation** (Scotland), **Hollyhock** (Canada): no restrictive
   terms; hubs sprint 2 (4 Nov 2026), filled to about 100 from The Shift
   Network's pipeline (`docs/content-audits/hubs-sprint-2/`).
9. **Gaia:** with stricter curation; conspiracy and alien content stays
   out (as with Megan SolarGlow). Merged with the Channels sprint, which
   isn't written up in this README yet; record its scope here when it
   starts.

**Regional sprints** (owner, 3 Nov 2026): after the location audit, sprints
also go **by region**, to fill the gap cities in
`docs/reports/2026-11-03-regional-coverage.md` (A: UK, Ireland, Western
Europe; B and C there). Same rules; every plan needs a published base
(§18.4). Lesson from Sprint A: centre faculty lists (Gaia House, Bodhi
College) rarely give a teacher's base, so search city first. The British
Wheel of Yoga and UK Reiki Federation directories can't be used (their terms
forbid reuse).

**Retreats from retreat-centre hubs:** their dated retreats come in as
offerings (`product_type: retreat`, with `start_date` and `end_date`), so
they feed the Upcoming Retreats shelf (open job #24) and drop off when over.

**Sprint queue** (owner, 9 Nov 2026). **Daily target: 100 new listings a day**
(was 20). Next, in order:
1. **Practice centres and apps** (from `docs/reports/2026-11-06-channels-apps-plan.md`):
   - Practice centres (Insight Meditation Center, Common Ground and others) come in as
     **Organisations** (hubs), with our teachers who teach there linked
     (`scripts/link-hub.mjs`).
   - Apps: genuine meditation, prayer and contemplative apps, each with a website and a
     contact route. Headspace stays. Calm is allowed. As with Insight Timer, the listing
     describes the meditation; sleep and anxiety wording is fine, never a claim to treat a condition (§18.4).
2. **Quantum-Touch sprint:** Quantum-Touch practitioners worldwide.
   - Read the official practitioner directory's robots.txt and terms first.
   - The health rule (§18.4): energy-healing work and pain relief through practice are
     fine; never a claim to cure or treat a disease or condition.
3. **Pipelines sprint 3's queue** continues from rank 312 (ranks 1–311, IMS included,
   were done in sprint 3): Sounds True (title-screened, names only) alternating with
   Kripalu and Esalen past faculty.
4. **Yoga schools sprint:** physical yoga schools worldwide, each as a **School** with its
   teachers linked ("Teaches at…") and its trainings and retreats as offerings. Spread
   across countries to help Near You. All standing rules.
5. **Channels:** waiting on the YouTube Data API key (the owner, 10 Nov 2026). From
   this machine, YouTube channel pages redirect to a cookie-consent page for curl and
   WebFetch alike, and consent pages are never accepted. Video oEmbed checks still work.

**The queue** (owner, 11 Nov 2026; the night sprint takes it in this order, README §20):
1. **YouTube channels through the Data API** (`node scripts/yt.mjs`): practice centres,
   monasteries, lineage and faith communities, non-English channels, channels of the
   centres where our teachers teach. Leads continue from the highest rank in
   `docs/content-audits/night-sprint-2026-11-09/leads/`.
2. **Lineage and association centre lists:** yoga (Sivananda, the Sharath authorised-
   teacher list, national Iyengar associations), Buddhist, Vedanta and Sufi networks.
   robots.txt first; lists are names only, each listing researched from its own site; no
   commercial directories.
3. **Single names** the owner adds (queued 12 Nov 2026: Pir Zia Inayat Khan, head of the Inayatiyya; Geoff Dawson,
   Ordinary Mind Zen Melbourne; Gabriella Giubilaro, founder of the Istituto Iyengar Yoga Firenze; Shirley Daventry
   French, co-founder of the Iyengar Yoga Centre of Victoria; done 13 Nov: Pir Zia and Gabriella in, the other two
   skipped), and **recording artists who teach** (sound healing, for example) when they teach classes, courses or
   retreats of their own. **Queued 16 Nov 2026** (from the 13 Nov report, §4.9): Jim Tucker (as an author), Breath-Body-Mind
   (Richard Brown and Patricia Gerbarg, one couple listing for their breath and meditation workshops), NDERF (as a
   free resource), the Coyote Institute (Lewis Mehl-Madrona), the Jung Platform (Machiel Klerk; a possible hub),
   Norman Fischer, Shodo Spring, Prague Yoga Collective.
4. **Parked** (owner): **Quantum-Touch** from rank 361 (10 Nov 2026; ranks 141–360 done,
   yield about 1 in 40); **Omega's "unsure" names** (11 Nov 2026; about 586 left, about 1
   in 15 after screening by name); **Sounds True** (11 Nov 2026; only "unsure" chunks
   left). Don't research them unless the owner reopens them.
5. **Retry on another day** (never the same day): San Francisco Zen Center, the Sati
   Center, Centre Sivananda Paris, the Buddhist Society of Western Australia, Krishna
   Kaur, Kathie and Paul Scott (the ingest's robots.txt request to quantumlife.ca failed;
   on the retry, look for a photo of both of them before using Paul's headshot), Ashram
   Sivananda Orléans and Shakti Shala Antigua (the ingest's robots.txt request failed: 502
   and a dropped connection; plans held), La Sarmiento (connection errors), Bakara
   Wintner (429). Sivananda Ashram Bahamas goes in once a usable photo loads. **16 Nov 2026:** the
   ingest now identifies itself honestly as `Spiritpedia/1.0 (+https://spiritpedia.co/about;
   love@spiritpedia.co)` (owner; `scripts/lib/images.mjs`), still obeying robots.txt (a site that
   refuses it stays refused). Six of the eight plans held for dropping the old agent went in with it;
   Zen Fields still refuses. The socket-error plans above (Sati, Centre Sivananda Paris, Kathie and
   Paul Scott, Shakti Shala) may load with the new agent on their next retry.
   **First thing in the next night sprint (owner, 16 Nov 2026):** retry these five plans once,
   dev then live, before any other source: `the-sati-center`, `centre-sivananda-paris`,
   `kathie-and-paul-scott`, `shakti-shala`, `san-francisco-zen-center` (each with its
   `-teachers.json` links). A plan that still fails stays held with the new reason.
6. **Waiting:** Ally Bogard (a photo from her); Yongey Mingyur Rinpoche (a clean contact route; decoded emails are never used);
   Aaravindha Himadra (a certain photo; use his contact form).
7. **Out** (owner, 11 Nov 2026): Lion's Roar (phone only; out unless a contact form
   appears), Buddhist Geeks (politics, and no contact route), and every plan whose only email is Cloudflare-protected with no form. The
   plans dropped on 11 Nov are in `night-sprint-2026-11-09/dropped/` with the reason.

**App 1.0.2** (owner, 10 Nov 2026; 1.0.1 is in review and stays as it is; plan it as soon as
1.0.1 is approved). Branch `release/1.0.2` (local, from `main`).
**First item, done on the branch (71fe01c):** hyphens count as spaces in the crisis
check (`emotion_safety.dart` → checkCrisis), as on the website since 10 Nov. The shared
cases now pin "self-harm" as crisis, so **`flutter test` on `main` fails the safety test
until this branch is merged**; on the branch it passes. Then the website's
gap-check fixes, ported: Near You sorts and never filters, "Closest to you" is the full
list (`shelf_rules.dart` nearYou/closest, `home_screen.dart`); subject-name search ignores
spaces, hyphens and capitals (`content_search.dart`; the feelings normaliser stays as it
is); subject pages in tier order, nearest first within a tier (`content_repository.dart`,
`subject_screen.dart`). Website versions: `web/utils/area.js`, `web/utils/subjectSearch.js`,
`web/components/SubjectHealersShelf.jsx`.
**All built (16 Nov 2026):** the ports above (db78102, 7d3f00e, 1105779), Buy on Amazon
taps counted and the School label (eb76e2f), `main`'s `tool/build_release.sh` (ef617e3),
version **`1.0.2+29`** (29f686b). 383 tests pass, analyze clean. A worktree for building is at
`~/Sites/spiritpedia-1.0.2`. Submission steps: `docs/reports/2026-11-16-owner-answers-evening.md` §5.
**Deep links move to 1.0.3** (owner, 16 Nov): they need the Play app-signing SHA-256 and
Associated Domains for `co.spiritpedia.app`. **Merged into `main` (18 Nov 2026)**, after both stores approved it; §10.8 now
describes the 1.0.2 Near You rule, and `flutter test` on `main` passes the safety test again.
The worktree `~/Sites/spiritpedia-1.0.2` is removed; the branch is kept.

---

## 19. Fixing the broken-image queue (the morning routine)

When the owner asks to "go through the broken-image queue", the assistant
runs this, on **live** (the queue is live's). The owner's standing OK (27 Oct
2026) covers swapping images on **books, offerings and free resources**
directly, listed afterwards. **Teacher photos** are only suggested, for the
owner to choose. **Removed videos** are listed for the owner to delete. Nothing
else is changed.

1. **Plan:** `node scripts/fix-images.mjs --env live`. It reads the queue
   (rows shown in the Inbox, failures ≥ 2) and writes
   `docs/image-fixes/<date>.json` and a numbered contact sheet
   `<date>.sheet.png`. Reading only.
   - Books: the cover by ASIN, then Open Library (as ingestion, §18.2; Amazon
     pages are never opened).
   - Offerings and free resources: the image their own page shares, else its
     first large image.
   - Teacher photos: the share image of their website and YouTube channel.
   - A candidate must load, be an image of at least 300 px, and not be a
     placeholder, a logo or icon, a Google thumbnail, or the URL that failed.
     `http://` becomes `https://` when the host serves it.
2. **Look at the sheet.** Every swap is checked by eye: the right product, not
   a generic banner or a picture of something else. Set a doubtful row's
   `action` to `skip` in the plan.
3. **Apply:** `node scripts/fix-images.mjs docs/image-fixes/<date>.json --env
   live --apply`. Changes only rows still holding the planned old image, clears
   each one's queue row, and writes `<date>.live.applied.json` (before and
   after). Undo: the same with `--rollback`.
4. **Report to the owner**, in this order:
   - fixed: item, teacher, where the new image came from;
   - teacher photos: the candidate links, for a yes or no (then change it in
     Admin → the teacher → Profile → Images, or set the row to `swap` with
     `new` and `approved: true` and run `--apply` again; it changes only that
     photo and skips what it already applied);
   - videos to remove: title, teacher, link (deleted in Admin → the teacher →
     Content, or by the assistant when the owner says so);
   - not fixed: item and why, so the owner can find an image or remove it.
5. **Commit** the plan, the applied log and nothing else (`docs/` doesn't
   deploy). The sheet stays local (`docs/image-fixes/*.png` is ignored).

The shared finding and testing code is `scripts/lib/images.mjs`, also used by
`scripts/ingest.mjs`.

| Date | Fixed | Teacher photos suggested | Videos to remove | Not fixed |
| :--- | :--- | :--- | :--- | :--- |
| 27 Oct 2026 (by hand, before the script) | Ra Uru Hu: 14 offerings and 1 free resource (Jovian Archive renamed its images; each from its own page) | — | — | — |
| 27 Oct 2026 (first run, `2026-10-27.json`) | 17: 11 offerings, 4 free resources, 2 books (Tapping Insiders and Miracles Mastermind skipped after the sheet check) | Luchin (photo 1), Wim Hof (photo 2): both approved and set, from their YouTube channels | — (none queued yet; the first scheduled run after 0028 queues them) | 22: mostly Karina Grant's and Marisa Cranfill's (YMAA) offerings; Barbara Brennan's *Seeds of the Spirit 2001*; Chani's Astro 101 |

## 20. The daily routine (night sprint, morning, day)

**From 18 Nov 2026 (owner): the routine below is changed.**
- **Night sprints are PAUSED** until every current listing has been contacted. "Start the
  night sprint" waits until the owner lifts the pause.
- **Each morning, before anything else: free disk space** (owner, 2 Dec 2026, after the
  Mac froze with the disk full). Show `df -h /`. **Under 20 GB:** measure the folders in
  §13's baseline table, say what has grown since then, and suggest what's safe to clear
  from §13's safe list. Clear nothing outside the owner's standing safe list without a
  yes. Nothing over 1 GB outside it goes without asking first.
- **Then, first job:** fix the broken images in the admin Inbox (§19), then report.
- **The owner starts up to 50 outreach journeys a day, by hand**, from Admin → Outreach →
  **Up next**: every listing with an email that has never been contacted, organisations and
  schools first, then practitioners (by tier, then name), then channels, apps and
  publishers, each with its own Start, and "Started today: X of 50". At 50 the Start
  buttons there rest until the next day (a listing's own Outreach tab still works). Left
  out of the list: anything contacted before (a form contact too), claimed listings,
  people who have died, and an address already written to through another listing.
  Code: `web/app/api/admin/journey/up-next/route.js`, `utils/journey.js` → `upNext`.

The owner's standing routine as set on 11 Nov 2026 (night part paused, above):

**NIGHT: the content sprint.** It runs through the night from the queue in §18.7, with
the standing brief (`docs/content-audits/night-sprint-2026-11-09/BRIEF.md`) and every
rule. **Target: 100+ new listings.** Clean listings go to dev as they come in, then to
live at the end of the night; held ones wait for the owner. No questions overnight:
anything that needs the owner goes under "For you to decide". The report goes in
`docs/reports/YYYY-MM-DD-night-sprint.md` and `latest.md`.
- **To start it, the owner says "Start the night sprint"** (or types `/night-sprint`).
  The steps are in `.claude/skills/night-sprint/SKILL.md`; the helpers' prompt is
  `docs/content-audits/night-sprint-2026-11-09/HELPER-PROMPT.md`; the names list for
  duplicate checks comes from `node scripts/dev-names.mjs <out.json>`.
- **After the live insert, refresh Admin → Ops:** `node scripts/ops-sync.mjs --env live`
  (migration 0045). It copies the held plans, listings on dev only, the §18.7 retry list
  and the sprint reports into the admin, replacing the last sync.

**MORNING, before anything else: free disk space** (`df -h /`; under 20 GB, what's
grown and what's safe to clear, as above and §13). **Then the broken images.** Fix every broken image in the admin Inbox
(§19), then report. Then the owner's decisions on the night's report; after acting on
them (plans dropped, holds lifted, inserts), run `node scripts/ops-sync.mjs --env live`
again so Admin → Ops matches the repo.

**DAY:** whatever is being built.


### 20.1 Owner change and removal requests (standing rule, owner, 18 Nov 2026)

When the person or team behind a listing asks for changes or removals:

1. **Done within a day**, on dev and live, in Admin → Content → the listing → **Content**:
   edit or remove any single video, book, offering or free resource (title, description,
   price, link, image; every removal asks first), or **Remove all** of one type. Profile
   fields (bio, links, photo) are on the **Profile** tab.
2. **The listing is locked** against re-adding: **Switch lock on** in the same tab, with
   the note `owner request — keep minimal (<date>)`. While locked, the database refuses any
   new video, book, offering or free resource (migration 0053), and `scripts/ingest.mjs`,
   `scripts/link-hub.mjs` and `scripts/fix-images.mjs` stop or skip it, so no sprint,
   restore, image fix or ingest adds anything back. Locks show on the listing (a
   **Keep minimal** badge) and in Admin → Ops → **Locked listings**. Only the owner
   switches a lock off.
3. **The journey is stopped**: Outreach tab → **Mark replied** (or the stop reason they
   asked for: asked to stop, removal requested).
4. **The request is logged**: the listing's **Change log** (Content tab, `admin_edit_log`)
   keeps every edit and removal with the rows as they were, and a line goes in
   `docs/owner-requests/README.md` (who, what they asked, what was done, when).

**Claims stop journeys.** When anyone claims a listing (instant claim, claim request or
an application approved), its outreach journey stops at once with reason "claimed": in
the website code (`utils/journey.js` → `stopJourneyOnClaim`) and, once migration 0053
has run, by a database trigger on `user_profiles` as well. Before 18 Nov 2026 a claimed
journey only stopped at the next daily run, before its next email.
**Claimed wins** (owner, 20 Nov 2026; migration 0054): a claim marks the journey
"claimed" whatever state it was in (replied, contacted via form, complete, stopped),
keeping the replied date, which Outreach shows under Claimed. Only the never-again
reasons (asked to stop, removal requested, bounced/spam) keep their stored reason, so
the block outlives a revoked claim; the admin shows those as Claimed too. Outreach's
Claimed filter goes by the account link, as Claims and People do.

**Never again** (owner, 20 Nov 2026; migration 0055). Two admin buttons for a removal
request, so it doesn't need Claude Code:
- **Do not contact this email address** (each Up next row, each journey in Admin →
  Outreach, and a listing's Outreach tab): the address goes in `do_not_contact_emails`.
  Nothing is ever sent to it again (`utils/email.js` → `sendEmail` checks the list
  before every email of any kind, and sends nothing if the check fails); it comes off
  every listing that shows it (logged in `admin_edit_log`); running or paused journeys
  to it stop as `do_not_contact_email`; Up next leaves it out; Start and the daily job
  refuse it. A trigger on `healers` and `publishers` clears it if anything writes it
  again.
- **Removed at owner's request — never re-add** (a tick box in the listing's Delete
  dialog, beside "Do not contact" for its address): the listing goes in
  `do_not_revive` before it's deleted (§18.7). `scripts/ingest.mjs` refuses a plan with
  the same slug, name or website, and a trigger refuses the insert.

Both lists are shown, and a mistake can be taken off, in Admin → Outreach → **Never
again**. The rules are in `web/utils/neverAgain.js` (and its tests).

## 21. Running Spiritpedia without Claude Code

Most of Spiritpedia runs by itself. The owner runs the day from the admin; Claude Code
is needed only for the jobs in §21.3.

### 21.1 What runs on its own, and where to check it

| What | When (UTC) | Where to check it is healthy |
| :--- | :--- | :--- |
| **Journey emails** (`/api/cron/journey-emails`, Vercel cron) | daily 08:00 | Vercel → `spiritpedia-e58y` → Settings → **Cron Jobs** → journey-emails → **View logs**: a 200 every morning. Admin → **Outreach**: each journey's emails with sent, delivered or bounced. The first email 2s fall due on **8 Dec 2026**; that morning they should show as sent |
| **Account emails** (`/api/cron/account-emails`: Day 4, the late practitioner welcome) | daily 09:00 | Vercel → Cron Jobs → account-emails → View logs (200) |
| **Image audit** (`/api/cron/broken-images`) | daily 07:00 | Admin → **Inbox**: the line under the filters, "Image check last ran …", should show today; it says **overdue** if a run was missed. New broken images appear under Broken Images |
| **Push** (`/api/cron/push`, called by **Supabase pg_cron**, job `push-hourly`) | hourly, :05 | Supabase (live) → Integrations → **Cron** → `push-hourly` → its runs. Or in the SQL editor: `select status_code, created from net._http_response order by created desc limit 5;` (200 is good). **401** means Vault's `cron_secret` no longer matches Vercel's `CRON_SECRET`: run `supabase/scheduled/push-hourly.sql` again with Vercel's value. Admin → **Notifications** → "The last 7 days" shows what was sent |
| **Retention** (`/api/cron/activity-purge`) and **pending sign-ups** (`/api/cron/pending-signups`) | daily 05:00 and 06:00 | Vercel → Cron Jobs → View logs (200) |
| **Resend webhook** (`/api/email/resend-webhook`: delivered and bounced) | on every outreach email | Admin → Outreach: each email shows **Delivered** (or Bounced) within seconds. If emails stay without it, Resend → **Webhooks** shows failed attempts, and `RESEND_WEBHOOK_SECRET` must be set on Vercel |
| **Website deploys** | each push to `main` that changes `web/` | Vercel → `spiritpedia-e58y` → **Deployments** (Ready) |

On every cron, **401** means the secret is wrong and **503** means it is unset on Vercel.
Last checked 2 Dec 2026: account emails sent the first D14 reminder at 09:00 that day;
the approved claims (Cynthia Abulafia, 1 Dec) stopped their journeys.
Last checked 19 Nov 2026: image audit ran 07:01 that day with no error; account emails
last sent 09:00 on 17 Nov; push last sent 10:05 on 17 Nov (an hourly run); the webhook
has reported on all 51 outreach emails sent (6 bounced); no journey email is overdue.

### 21.2 The owner's day in the admin

The detail of every screen is in the admin guide (Admin → **Help**, `web/docs/admin-guide.md`).

1. **Inbox** (`/admin`), first thing: **broken images first** (§19; Fix on each), then
   applications (Approve or Decline), claim requests, reviews, content from owners,
   reports and closed accounts. Check "Image check last ran" says today.
2. **Outreach → Up next:** start up to **50 journeys** ("Started today: X of 50"); each
   Start sends email 1 at once. Replies come to love@spiritpedia.co: for each one, open
   the listing → **Outreach** tab → **Mark replied (today)**, or stop the journey with the
   reason they gave (asked to stop, removal requested: never emailed again).
3. **Reports** (`/admin/flags`), every day without fail (the Terms promise 24 hours):
   **Take review down**, **Ban reviewer** or **Dismiss**.
4. **Claims** (`/admin/claims`): the record of who manages what; waiting requests are
   decided in the Inbox. A claim stops its listing's journey by itself.
5. **Owner requests** (a listing's owner asks for changes or removals), within a day,
   following §20.1: Admin → **Content** → the listing →
   - **Content** tab: **Edit** any item (title, description, price, link, image), **×**
     to remove one, **Remove all** for a whole type, each with a confirm;
   - **Switch lock on** with the note `owner request — keep minimal (<date>)`, so
     nothing can add items back (shown as **Keep minimal** and in Ops → Locked
     listings);
   - **Profile** tab for the bio, links and photo;
   - **Outreach** tab: **Mark replied** (or the stop reason they asked for);
   - the **Change log** on the Content tab records it all. Add the line to
     `docs/owner-requests/README.md` at the next Claude Code session.
6. **Reviews** (`/admin/reviews`): approve or reject pending reviews.

### 21.3 What still needs Claude Code (or a developer)

- **Migrations:** written in `supabase/migrations/`; the owner runs each in the
  Supabase SQL editor, dev first, then live (§8, §12.7).
- **App builds and releases:** `app/tool/build_release.sh` for both stores, then the
  upload (§12.5–12.8). Next: 1.0.3 (deep links).
- **Content:** night sprints (paused, §20), hub sprints (§18.7), `scripts/ingest.mjs`
  plans, `scripts/link-hub.mjs`, `scripts/ops-sync.mjs` after inserts, and image swaps
  beyond the admin's Fix buttons (`scripts/fix-images.mjs`).
- **Code changes** to the website (a push deploys) or the app, and the reports in
  `docs/reports/`.
- **Disk:** when the disk fills, the owner's safe list is in §13, and the reinstall steps
  are in §22, "After a clean-up".

## 22. Restore on a new Mac

Everything else is in git. These are the things that exist **only on this Mac** (state
on 19 Nov 2026). All of them are backed up (owner, 19 Nov 2026); where is in the next
table.

| Item | Path on this Mac | Backed up |
| :--- | :--- | :--- |
| Website env, live | `web/.env.local` | Apple Passwords |
| Website env, dev | `web/.env.development.local` | Apple Passwords |
| App config, live | `app/config/prod.json` | **In git** (public values only), and Apple Passwords |
| App config, dev | `app/config/dev.json` | Apple Passwords |
| Play upload keystore | `~/.secrets/spiritpedia/android/upload-keystore.jks` | Google Drive, and Apple Passwords |
| Its passwords and alias | `~/.secrets/spiritpedia/android/key.properties` | Apple Passwords |
| Firebase service account, live | `~/.secrets/spiritpedia/firebase/live-spiritpedia-ad62b.json` | Apple Passwords (its values are also on Vercel) |
| Firebase service account, dev | `~/.secrets/spiritpedia/firebase/dev-spiritpedia-dev-5e4d5.json` | Its values are in `web/.env.development.local` (Apple Passwords) |
| Store builds (.ipa, .aab) | `app/build/ios-release/`, `app/build/android-release/` | Google Drive |
| Xcode archives (with symbols) | `~/Library/Developer/Xcode/Archives/2026-10-28`, `2026-11-03`, `2026-11-17` | Google Drive |
| Claude Code memory | `~/.claude/projects/-Users-SundaySouLounge-Sites-spiritpedia/memory/` | Not backed up (optional; this README holds the rules) |
| GitHub SSH key | `~/.ssh/id_ed25519` | Not needed: make a new key on the new Mac and add it to GitHub |

### Where the backups are (names and places only, never values)

| Where | Entry or folder | Holds |
| :--- | :--- | :--- |
| Apple Passwords | ".env (Spiritpedia)" | `web/.env.local` and `web/.env.development.local` |
| Apple Passwords | "Spiritpedia Android key.properties" | The upload keystore's passwords and alias |
| Apple Passwords | "Spiritpedia Android upload key" | The upload keystore |
| Apple Passwords | "Spiritpedia app prod.json", "Spiritpedia app dev.json" | `app/config/prod.json`, `app/config/dev.json` |
| Apple Passwords | "Spiritpedia Firebase live service account" | `live-spiritpedia-ad62b.json` |
| Apple Passwords | "Supabase (spiritpedia-dev)", "supbase (spiritpedia)" (spelt so) | Database logins, dev and live |
| Apple Passwords | "Spiritpedia Admin Control" | The admin login |
| Apple Passwords | "OpenAI (Spiritpedia)" | The OpenAI account |
| Google Drive (My Drive) | "ANDROID BUILD" | The `.aab` files for 1.0.0, 1.0.1 and 1.0.2; `spiritpedia-upload-key.zip` (the keystore); `play-icon-512.png` |
| Google Drive (My Drive) | "IOS BUILDS" | The `.ipa` files for 1.0.0, 1.0.1 and 1.0.2 |
| Google Drive (My Drive) | "Xcode archives" | `2026-10-28`, `2026-11-03`, `2026-11-17` |

- **The keystore (Drive) and `key.properties` (Apple Passwords) are needed together**
  to sign any Android update. Either alone is useless.
- **The `CRON_SECRET` in the local `web/.env.local` is stale** (live is fine: Vercel and
  Supabase Vault match). Regenerate it only if a local cron test needs it.

Not on this Mac at all, and safe where they are: Vercel's environment variables, the
APNs key (Firebase console, both projects), Apple signing (Xcode's automatic signing
with team `KT2XV84345`; the only local certificate is an Apple Development one), the
Firebase app settings (`app/lib/core/firebase/options_*.dart`, in git), Supabase Vault's
`cron_secret`.

**Checklist**
1. Install Xcode 27 (and its command line tools), Homebrew, Node 24 (nvm), Flutter
   3.47.7 (in `~/development/flutter`), Android Studio with SDK platforms 34–36 and
   NDK 28.2, and Chrome.
2. Make an SSH key, add it to GitHub, then
   `git clone git@github.com:EliteArtists/spiritpedia.git ~/Sites/spiritpedia`.
3. From Apple Passwords, recreate `web/.env.local` and `web/.env.development.local`
   (names in §5), and `app/config/dev.json` (the "Spiritpedia app dev.json" entry).
4. Recreate `~/.secrets/spiritpedia/android/` (the `.jks` from Drive's
   `spiritpedia-upload-key.zip` and `key.properties` from Apple Passwords) and `~/.secrets/spiritpedia/firebase/`; then
   `chmod 700` the folders and `chmod 600` the files. `storeFile` in `key.properties`
   must point at the new path.
5. Website: `cd web && npm ci && npm test && npm run dev` (dev data on port 3000).
6. App: `cd app && flutter pub get && flutter test`. In Xcode, sign in with the Apple
   account (team `KT2XV84345`) so automatic signing can make the certificates. Check the
   upload key: `keytool -list -v -keystore ~/.secrets/spiritpedia/android/upload-keystore.jks`
   shows the SHA-256 in §4.
7. Copy the store builds from Google Drive ("IOS BUILDS", "ANDROID BUILD") into
   `app/build/ios-release/` and `app/build/android-release/`, and the "Xcode archives"
   folders into `~/Library/Developer/Xcode/Archives/`.
8. Store builds only through `app/tool/build_release.sh` (§12.5).

### After a clean-up (this Mac, 2 Dec 2026)

These were removed to free space. Each one comes back by itself or with one command:

| Removed | How it comes back |
| :--- | :--- |
| `web/node_modules` | `cd web && npm ci` (before `npm test`, `npm run dev` or a build) |
| `web/.next` | made again by `npm run dev` or `npx next build` |
| npm cache (`~/.npm`) | filled again by `npm ci` (needs the network) |
| pub cache (`~/.pub-cache`) | `cd app && flutter pub get` |
| CocoaPods (none were cached) | `cd app/ios && pod install` before an iOS build |
| Gradle (`~/.gradle`, already empty) | the next Android build downloads about 3.5 GB |
| `~/Library/Caches` | each app rebuilds its own |
| unavailable simulators | not needed; the iOS 18.2 runtime and the Android emulator are kept |

Kept, always: `~/.secrets`, the env files, `app/config/*.json`, `app/build/ios-release/`
and `android-release/`, Xcode's Archives, `docs/`, `supabase/` and git. Never run
`flutter clean` in `main`.

Made with love in Tavira 💫
