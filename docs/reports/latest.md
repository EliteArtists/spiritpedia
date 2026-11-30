# Owner items, the finish-your-listing reminder, and the sitemap — 30 Nov 2026

You approved all six on 30 Nov. All six are done and live on the website. One thing
is waiting for you: **migration 0058**, dev first, then live (details at the end).

## 1. Who approved, and owner actions in the Change log (A2)

**What changed:**

- **Who approved:**
  - every owner submission now records who approved or declined it;
  - the submission's page says "This was approved on 30/11/2026 by Admin".
- **The Change log** on a listing (Admin → Content → the listing) now shows what its
  owner did, alongside your own edits:
  - "Added by the owner, approved: offering 'Quantum-Touch Level 1'", with who approved
    and when;
  - "Changed by the owner, approved: …", with before and after;
  - "Removed by the owner: …", with their name and a full copy of what went.
- **The "Added by the owner" tag:** a small violet tag beside each item an owner added,
  in Admin → Content only. Hover over it for the approval date and who approved. The
  public page is unchanged.
- **Asha's two actions** (her new course, and her removal of the old workshop on
  29 Nov) are filled into her Change log by 0058, at the times they happened. They're
  marked "Recorded later". Past approvals are marked as approved by "Admin", since
  there has only ever been one admin sign-in.

**Before you run 0058:**

- approving and declining work exactly as before;
- the tag already shows;
- only "who approved" and the Change log entries wait for it.

**Tested on dev** with a test course on a dev listing, removed afterwards:

- approval worked;
- the tag showed, with "Approved 30 Nov 2026, 12:56";
- nothing was logged yet, as expected before 0058.

## 2. Removed items are never re-added, and sprints leave claimed listings alone (A4)

All three rules are in the sprint scripts (`scripts/ingest.mjs`, `scripts/link-hub.mjs`):

1. **Tidied links.** A removed link is recognised even if written differently: http or
   https, with or without `www.`, a trailing `/`, a `#…`, tracking tags, or capitals. A
   YouTube video is matched by its id and an Amazon book by its ASIN.
2. **Removed titles.** An item with the same title as one the owner removed from that
   listing is skipped, whatever its link. Small differences in punctuation don't
   matter ("Quantum Touch Level 1 Virtual Workshop - Becoming Energized" still
   matches).
3. **Claimed listings.** A sprint adds nothing at all to a listing or publisher its owner
   has claimed:
   - no items;
   - no profile update;
   - no teacher, co-author or publisher link.

   The script stops with "is claimed: its owner manages it". When a hub's teachers are
   linked, a claimed teacher is left out and named.

**Checked against live, without inserting anything:**

- a plan adding the old workshop's title to Asha's listing, with another link, was
  refused because the listing is claimed. The item was also skipped as "removed (same
  title on this listing)";
- a plan adding her old link, written `http://…/quantum-touch.html/?utm_source=x`, to
  another listing was skipped as "removed (same link)".

**One thing these rules don't cover:** the **morning broken-image fixes**. They still
replace a broken picture on a claimed listing, because they add nothing and keep the
listing looking right. Say if you'd like claimed listings left out of those too.

The README's sprint rules (§18.4), the night-sprint brief and the admin guide say all
this.

## 3. The price badge (A6)

- **What changed:** a price too long for the card's badge now shows its first amount.
  Asha's course card reads **$350**, and the full wording shows on hover and on the item
  page. Short prices ("£120", "Free", "By donation") are unchanged.
- **Checked:** on a dev listing page, "$350 for new comers; $175 to repeat the course."
  showed as "$350".
- **The app:** the same rule is on the 1.0.3 list in the README.

## 4. The finish-your-listing reminder (B2)

- **The email:** D14, "Your Spiritpedia listing, whenever you're ready", in your
  approved wording, signed **"With love, Ross"**. It's in the copy document
  (`docs/email-copy-2026-10-21.md`) and the email list (`docs/emails.md`).
- **When it's sent:** in the 09:00 daily run, once only, 3 days after sign-up, to a
  practitioner whose application is still incomplete (no name or no description). It
  skips anyone who:
  - has finished their application;
  - is linked to a listing;
  - has unsubscribed;
  - has deleted their account.

  Only accounts from the last 14 days are considered.
- **The history:** Admin → People → their record now lists **Emails sent**, such as
  "Practitioner welcome (D1)" and "Finish your listing reminder (D14)", each with its
  date.
- **alcircle@gmail.com** gets it in the **2 Dec 09:00 run**, as you said.
- **Tested on dev** (no email key there, so nothing could send) with a test account
  that had skipped, dated 4 days back, removed afterwards:
  - the run tried exactly one email, the reminder;
  - with the account unsubscribed, it skipped it;
  - once the application was finished, it sent nothing.

## 5. My Account for an unfinished application (B1)

- **What changed:** instead of "Your profile is under review…", the page says:

  > **Your listing isn't finished yet**
  > Whenever you're ready, add your name and a few lines about your work, and we'll
  > take a look. Meanwhile your account works as usual: explore, save to My Library and
  > leave reviews.
  > [Finish your listing →]

- **The button:** it opens the setup form.
- **Account type:** it reads "Practitioner (listing not finished)".
- **Checked:** signed in as the dev test account, in a browser on the local website.

## 6. The sitemap (fixed)

**Why it was stale:**

- **Size:** the single sitemap had grown to **4.9 MB** (24,136 addresses).
- **The limit:** Vercel won't return more than 4.5 MB from a function, and that's what
  rebuilds the sitemap each hour.
- **What happened:** the last rebuild that stuck was on 27 Nov at 10:52. Every one
  since then failed, so the 27 Nov copy kept being served.
- **What I couldn't check:** the Vercel logs. Reading them was refused here, so the cause
  is the size evidence above, not a log line. The fix works whatever the exact cause.

**The fix:**

- **An index:** `/sitemap.xml` (the address Google and robots.txt already use) is now an
  index of 11 smaller pieces, such as `/sitemaps/healers-1.xml` and
  `/sitemaps/videos-2.xml`.
- **Piece size:** each piece holds at most 5,000 addresses, about 1 MB, and is rebuilt
  each hour.
- **Same contents:** the same 24,136 addresses as before. Asha's new course is in, and
  her old workshop is out.
- **Room to grow:** a section that grows past 5,000 gets another piece by itself.
- **Nothing for you to do:** Google reads an index like a sitemap. If you look in Search
  Console, it should list the pieces under `/sitemap.xml` within a few days.

## Checks

- **Web tests:** 290 pass, 8 of them new (sitemap pieces, price badge, the incomplete
  rule, the reminder email).
- **Script tests:** 16 pass, 3 of them new (tidied links and removed titles).
- **Lint:** no new problems.
- **The build:** it passes.
- **Live data:** everything I read on live was read-only.
- **Dev test data:** the test account, course and submission are all removed.
- **Live, after the deploy:** `/sitemap.xml` is the index of 11 pieces, and each piece
  is cached for the hour. Asha's course is in the offerings piece. Her card shows
  **$350**.

## Waiting for you: migration 0058

**The file:** `supabase/migrations/0058_owner_actions_in_change_log.sql`. Run it on
dev first, then live.

**Check row:**

- **dev: 1, 1, 0, 0**
- **live: 1, 1, 1, 2**

**The four numbers are:**

- the "decided by" column;
- the Change log takes owner actions;
- past decisions marked "Admin" (on live: Asha's approval);
- owner entries in the Change log (on live: Asha's course and her removal).

Tell me when it's in and I'll check Asha's Change log on live.

**Done (30 Nov, after you ran 0058):** on live, Asha's Change log shows her removal of the old workshop (29 Nov, by her) and her new course (approved 30 Nov, by Admin). On dev, a test owner's new item, change and removal were each logged, the two approvals with the approver's name. New approvals show the name in the `ADMIN_NAME` setting, or "Admin" if it isn't set. The morning broken-image fixes stay as they are on claimed listings, as you said.
