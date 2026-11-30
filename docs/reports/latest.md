# Asha's course, and incomplete applications — 30 Nov 2026

Every check below was read-only, on live. **Nothing has been changed.** Everything that
needs your OK is listed at the end.

## A. The first item added by an owner: Asha Carolyn Young's "Quantum-Touch Level 1"

### 1. It shows, with its image, price and link: yes

- **Her listing page** (`/healers/asha-carolyn-young`) shows it once, with its picture.
- **The item page** (`/offerings/quantum-touch-level-1`) shows the title, picture,
  description and the full price ("$350 for new comers; $175 to repeat the course.").
- **The link** (`ashashealingarts.com/quantum-touch.html`) opens.
- **The picture** is hosted by us and loads.
- **Subjects:** she suggested Breathwork, Energy Medicine, Quantum Healing and Chakra
  Healing. You added Quantum Touch. All five exist, and the course comes up under each
  of them.
- **The app** reads the same records. I checked the course is visible to the public
  (with no sign-in), for her listing and under all five subjects. The app shows the
  same title, picture, price and link.

### 2. Marked as hers, with the approval in its history: only partly

- **What exists:** the submission record says she added it (from her account, 29 Nov
  21:34) and that it was approved on **30 Nov at 12:02**. Admin → Inbox → the
  submission still shows this.
- **What's missing:**
  - **Nothing marks the course itself as added by the owner.** The listing page and
    Admin → Content show it like any other course.
  - **The approval isn't in the listing's Change log.** That log only records changes
    made in Admin → Content.
  - **Her removal of the old item isn't in the Change log either.** It's only in "What
    owners removed lately" in the Inbox.
  - **Who approved isn't recorded.** There's only the date. There's one admin today, so
    it was you, but the record doesn't say so.
- **Proposed fix (needs your OK and a small migration, 0058):**
  - record who approved or declined each owner submission;
  - write each owner action into the listing's Change log: "Added by the owner, approved
    30 Nov 12:02 by Admin", "Removed by the owner, 29 Nov 21:04";
  - show a small **Added by the owner** tag on the item in Admin → Content. This is
    admin only, and the public page stays as it is.

### 3. She was told it's live: yes

- **What's sent:** approving sends an email straight away.
- **Asha's email:** "Your course 'Quantum-Touch Level 1' is now live on Spiritpedia"
  was sent to her at 12:02 on 30 Nov, and our email service shows it **delivered**.
  Nothing new is needed.

### 4. The removed old item stays removed: yes today, with two gaps

- **On the site:**
  - **The old item is gone everywhere:** her page, the five subject pages, the app and
    its old address (`/offerings/quantum-touch-level-1-virtual-workshop-becoming-energized`
    now says "not found").
  - **Nobody had saved or reviewed it**, so nothing else was lost.
  - **Her bio still mentions the workshop by name** ("She teaches the Quantum-Touch
    Becoming Energized (Level 1) workshop online…"). That's true and harmless. It's her
    listing to edit, so I've left it alone.
- **Re-adding by the night sprints:**
  - **What protects it now:** every sprint and re-ingestion skips anything whose link an
    owner has removed. The old item's link is exactly the link of the new course, so it
    can't come back that way.
  - **Gap 1, a slightly different link:** the check needs the link to match exactly. The
    same page written as `http://`, without `www.`, with a trailing `/` or with a tracking
    tag would get through.
  - **Gap 2, a different site:** the same workshop listed elsewhere (for example on the
    Quantum-Touch website's event pages) would get through. Sprints can still add items
    to a listing its owner has claimed.
- **Proposed fix (needs your OK, scripts only, no migration):**
  1. **Compare tidied links.** Sprints compare links after tidying them (http/https,
     `www.`, trailing `/`, `#…`, tracking tags).
  2. **Also skip by title.** Sprints also skip an item with the same title as one the
     owner removed from that listing.
  3. **Leave claimed listings alone.** Sprints add nothing at all to a **claimed**
     listing: the owner manages it, as with a "keep minimal" lock. A claimed listing's
     owner adds their own items.
  - With these, the old item is treated as "never re-add".

### 5. No duplicate: yes

- **On live:** her listing has exactly one course, the new one. The old one was deleted
  on 29 Nov before the new one was approved.
- **Everywhere else:** nothing is counted twice, on her page, the subject pages or the
  app.

**Something else I noticed, not about Asha:** the public sitemap (`/sitemap.xml`, used
by Google) hasn't refreshed for about three days, though it's meant to refresh every
hour. So it still lists the old item's address and not the new one. Google will just
see a "not found" and drop it, so no harm to Asha. But every new listing and item since
about 27 Nov is missing from the sitemap. I'd like to look into why (**needs your OK**;
it's a website change once I find the cause).

### 6. The price on the card is cut off

- **What happens:** the card's price badge fits only about 20 capitals, so "$350 for new
  comers; $175 to repeat the course." shows as "$350 FOR NEW COMER…". The item page
  already shows the full price.
- **Simplest fix (proposed, nothing changed yet):** the badge shows just the **first
  amount** in the price, and the item page keeps the full wording, as now.

  | Price as written | Badge now | Badge after |
  |---|---|---|
  | $350 for new comers; $175 to repeat the course. | $350 FOR NEW COMER… | $350 |
  | £120 | £120 | £120 |
  | £20/month | £20/MONTH | £20/MONTH (short, so as written) |
  | Free | FREE | FREE |
  | By donation | BY DONATION | BY DONATION |

  - **The rule:** a price that fits is shown as written. A longer one shows its first
    amount. With no amount in it, it's cut as now.
  - **On the website:** the change goes live on the next deploy.
  - **In the app:** the same rule would go into the next app release. Its card shows
    the price the same way.

## B. Incomplete applications (alcircle@gmail.com, 28 Nov)

**What happened:**

- **28 Nov 15:32:** they made an account and chose practitioner.
- **On the setup form:** they pressed **Skip for now**.
- **The record now:** a practitioner, "pending", with no name or description. Admin
  shows it as **incomplete**, and Approve is blocked until they finish.
- **Email:** they got the practitioner welcome (D1) at sign-up, and nothing since.
- **Anyone else?** They're the only incomplete applicant on live.

### 1. Can they use Spiritpedia like an explorer meanwhile? Yes, with two small differences

- **What I checked:** this is from the code and the database rules. I didn't sign in as
  them.
- **What they can do:**
  - **Browse:** everything, on the website and the app.
  - **My Library:** saving works for every account, whatever its type.
  - **Reviews:** any signed-in account can write one. Nothing checks whether it's a
    practitioner or an explorer.
- **The two differences:**
  1. **My Account tells them the wrong thing.** It says "Your profile is under review.
     We are reading it properly. You will hear from us within a few days." Nothing has
     been sent to review. There's also **no link back to the form** to finish it. That
     matters for the reminder, since it tells them to finish from their account.
  2. **No explorer emails.** They don't get the explorer emails (Day 4 and the discovery
     editions), which go only to people who haven't applied. That seems right to me, and
     I'd leave it.
- **Proposed fix, with the reminder:** for an incomplete applicant, My Account shows a
  notice instead of "under review":

  > **Your listing isn't finished yet**
  > Whenever you're ready, add your name and a few lines about your work, and we'll take
  > a look. Meanwhile your account works as usual: explore, save to My Library and leave
  > reviews.
  > [Finish your listing →]

  The button opens the setup form with anything they've already filled in.

### 2. The reminder email: wording for your OK

**When it's sent:**

- **Once only**, 3 days after sign-up, in the existing 09:00 daily run.
- **Only while they're still incomplete:** no name or no description, not linked to a
  listing, and the account still exists.
- **It's dropped** if they finish, claim a listing or delete the account first.
- **Only recent accounts:** the run looks back 14 days, as the other account emails do.
  No older account suddenly gets one.

**How it's recorded:**

- Like every once-only email (`email_sends`), so no migration.
- **The application's history:** People → their record gains a short **Emails sent**
  list, showing the welcome and the reminder with dates.

**The wording:** it's in the same voice as the welcome (D1). It would be **D14** in the
copy document. No name was given, so it opens "Hello,".

Subject: **Your Spiritpedia listing, whenever you're ready**

> Hello,
>
> A few days ago you started setting up your listing on Spiritpedia. There's no rush.
> Whenever you're ready, you can finish it from your account.
>
> It only takes a few minutes: your name, a few lines about your work and, if you like,
> your links and photos. Once it's in, we check a few details and let you know when
> your listing is live.
>
> In the meantime, your account works just like any other. You can explore, save what
> speaks to you in My Library and leave reviews.
>
> [Finish your listing]
>
> If you have a question, or you'd rather not have a listing after all, simply reply.
>
> With love,
> The Spiritpedia team

**Please note:** if this goes live before 2 Dec, alcircle@gmail.com would get it in the
**2 Dec 09:00 run**. That would be a real email to a real person. If you'd rather they
didn't, tell me and I'll leave accounts made before the switch-on out.

## Needs your OK

1. **A2, who approved and the Change log.** Migration 0058, then the admin changes: who
   approved, owner actions in the Change log, and an "Added by the owner" tag in Admin.
2. **A4, never re-adding.** Sprints compare tidied links, also skip by the removed title,
   and add nothing to claimed listings.
3. **A6, the price badge.** It shows the first amount. Website now, app in its next
   release.
4. **B2, the reminder.** The wording above, or your changes. Should alcircle@gmail.com
   get it on 2 Dec?
5. **B1, My Account for incomplete applicants.** The notice and "Finish your listing"
   instead of "under review".
6. **The sitemap**, three days stale: may I find out why and fix it?
