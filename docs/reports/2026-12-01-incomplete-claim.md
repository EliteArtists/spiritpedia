# An incomplete application that's really an existing listing — 1 Dec 2026

You asked about Cynthia Abulafia: cynthia.abulafia@gmail.com signed up as a practitioner
and pressed "Skip for now", but that's the address on her listing, Cynthia Abulafia. All
three are done and on the website, ready for you to approve her.

## What I found (live, read only)

- **Her application:** waiting, with no name or description, so Admin treated it as
  incomplete. The Listing choice was greyed out, which is why you couldn't choose her listing.
- **Her listing:** not claimed yet, and its email is exactly the one she signed up with.
- **Her outreach journey:** running, started today at 10:24.
- **The "finish your listing" reminder:** nothing sent yet. It would have gone on 4 Dec.

## What changed

1. **An incomplete application can be approved as a claim.**
   - **What you can do now:** choose her listing under **Listing** and press **Approve as
     a claim**.
   - **Name and description:** they come from the listing, and the listing is left as it is,
     since her application has nothing to add.
   - **Still blocked:** **Create a new listing** stays greyed out until the application is
     finished. It now reads "Create a new listing (needs a name and description)".
   - **Her account's name:** an account with no name takes the listing's name, for a person
     only. So her account and her email greet her as Cynthia.
2. **The same email chooses the listing by itself.**
   - **When:** she signed up with exactly the listing's email, and nobody manages that
     listing.
   - **What you see:** that listing is already chosen, with a green line: **"Same email as
     the listing: approve as a claim"**.
   - **When you choose:** two listings with that email, or one already claimed. Then
     nothing is chosen.
3. **Approving stops the journey and the reminder.**
   - **The journey:** it stops ("claimed").
   - **The reminder:** it only goes to applications still waiting, so it won't go.
   - **What she gets:** "Your claim to Cynthia Abulafia is approved" and the notification
     in the app.

   This part needed no new code. I checked it on dev.

## Checked on dev

I set up the same case on a dev listing, with a test account (plus-address) and a running
journey:

- **The Inbox:** it showed the incomplete notice and the green line, with the listing
  already chosen. "Create a new listing" was greyed out and **Approve as a claim** could be
  pressed.
- **Approving:** the account was approved, linked and given the listing's name, and the
  listing showed as claimed. The journey stopped as "claimed", and Admin → Claims had the
  record.
- **The daily email run:** no reminder.
- **Cleanup:** all test data is removed, and the dev listing's email and claimed state are
  back as they were.

## Also done

- **Disk:** I removed the caches you named: the website's local build cache (`web/.next`),
  my scratchpad's bulk, and the ChatGPT, Codex and Atlas caches. **4.3 GB free** after.
  VS Code was running, so its ShipIt cache was left.
- **Yesterday's dev cleanup:** dev answered again today. The 0058 test owner and its data
  are removed, so jeffrey-chand on dev is no longer claimed.
- **Checks:** 291 web tests pass, one of them new. The build passes, with no new lint
  problems.

## For you

**Cynthia's approval.** Open her application in the Inbox and press **Approve as a claim**.
That sends her the claim approved email.
