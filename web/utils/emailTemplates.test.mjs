import { test } from 'node:test';
import assert from 'node:assert/strict';
import { greeting, renderEmail, SITE } from './emailParts.js';
import {
  applicationApproved,
  claimApproved,
  explorerWelcome,
  formatWhen,
  practitionerWelcome,
  applicationReminder,
  reviewApproved,
  reviewReceived,
  reviewReported,
} from './emailTemplates.js';

// No template may ever show a bracketed placeholder, "Hi there", "Hi ," or
// "undefined"/"null" — whatever is missing.
function assertClean(m) {
  for (const part of [m.subject, m.text, m.html]) {
    assert.doesNotMatch(part, /\[[^\]]*\]|Hi there|Hi ,|undefined|null/);
  }
}

test('greeting: "Hi name," with a name, "Hello," without', () => {
  assert.equal(greeting('Jane'), 'Hi Jane,');
  assert.equal(greeting('  '), 'Hello,');
  assert.equal(greeting(null), 'Hello,');
});

test('every link is on www', () => {
  assert.equal(SITE, 'https://www.spiritpedia.co');
});

test('renderEmail: buttons, headings, escaping, sign-offs', () => {
  const m = renderEmail({
    subject: 's',
    blocks: ['Hello,', { heading: 'Head' }, 'Body <b>', { button: 'Go', url: 'https://x.test/?a=1&b=2' }],
    signOff: 'starFarewell',
  });
  assert.match(m.text, /Head\nBody <b>/);
  assert.match(m.text, /Go: https:\/\/x\.test\/\?a=1&b=2/);
  assert.match(m.text, /See you among the stars,\n\nYour Guiding Star\nand the Spiritpedia Constellation$/);
  assert.match(m.html, /<strong>Head<\/strong><br>Body &lt;b&gt;/);
  assert.match(m.html, /href="https:\/\/x\.test\/\?a=1&amp;b=2"/);
  assert.match(m.html, /See you among the stars,<\/p><p>Your Guiding Star<br>and the Spiritpedia Constellation<\/p>$/);
});

test('B1: the app version speaks of tap and hold; the website version of the button', () => {
  const app = explorerWelcome({ firstName: 'Jane', platform: 'app' });
  assert.equal(app.subject, 'Welcome to Spiritpedia');
  assert.match(app.text, /^Hi Jane,\n\nI am your guiding star\. We met just a second ago\./);
  assert.match(app.text, /Tap and hold/);
  const web = explorerWelcome({ firstName: '', platform: 'web' });
  assert.match(web.text, /^Hello,\n\nI am your guiding star\.\n\nYour Library/);
  assert.match(web.text, /floating My Library button/);
  assert.doesNotMatch(web.text, /Tap and hold/);
  // No platform recorded (before migration 0021): the website version.
  assert.match(explorerWelcome({ platform: null }).text, /floating My Library button/);
  // The website version ends with the app line and both badges, counted,
  // before the farewell; the app version doesn't.
  assert.match(
    web.text,
    /more personal\.\n\nSpiritpedia is even better on the app\.\n\nApp Store: https:\/\/www\.spiritpedia\.co\/get-app\/app-store\?from=welcome_email\nGoogle Play: https:\/\/www\.spiritpedia\.co\/get-app\/google-play\?from=welcome_email\n\nSee you among the stars,/
  );
  assert.match(web.html, /<img src="https:\/\/www\.spiritpedia\.co\/email\/app-store\.png" alt="Download on the App Store"/);
  assert.match(web.html, /<img src="https:\/\/www\.spiritpedia\.co\/email\/google-play\.png" alt="Get it on Google Play"/);
  assert.doesNotMatch(web.text, /follow/i);
  assert.doesNotMatch(app.text, /App Store|Google Play|better on the app/);
  assertClean(app);
  assertClean(web);
});

test('D14: the reminder, from Ross, with the button to the account', () => {
  const m = applicationReminder({ firstName: '' });
  assert.equal(m.subject, "Your Spiritpedia listing, whenever you're ready");
  assert.match(m.text, /^Hello,\n\nA few days ago you started setting up your listing on Spiritpedia\./);
  assert.match(m.text, /Finish your listing: https:\/\/www\.spiritpedia\.co\/account/);
  assert.match(m.text, /simply reply\.\n\nWith love,\nRoss$/);
  assert.match(applicationReminder({ firstName: 'Jane' }).text, /^Hi Jane,/);
  assertClean(m);
});

test('D1: the name is in the subject only when there is one', () => {
  assert.equal(practitionerWelcome({ firstName: 'Jane' }).subject, 'Welcome to Spiritpedia, Jane');
  const m = practitionerWelcome({ firstName: '' });
  assert.equal(m.subject, 'Welcome to Spiritpedia');
  assert.match(m.text, /Visit your account: https:\/\/www\.spiritpedia\.co\/account/);
  assert.match(m.text, /With love,\nThe Spiritpedia team$/);
  assertClean(m);
});

test('D3: live, with the listing button', () => {
  const m = applicationApproved({
    firstName: 'Jane',
    listingName: 'Jane Doe Healing',
    listingUrl: `${SITE}/healers/jane-doe-healing`,
  });
  assert.equal(m.subject, 'Jane Doe Healing is now live on Spiritpedia');
  assert.match(m.text, /View your listing: https:\/\/www\.spiritpedia\.co\/healers\/jane-doe-healing/);
  assertClean(m);
  assertClean(applicationApproved({ listingUrl: SITE }));
});

test('D7: the app once, as plain text', () => {
  const m = claimApproved({ firstName: 'Jane', listingName: 'White Tiger Qigong' });
  assert.ok(m.text.includes('Spiritpedia is also on the App Store and Google Play: spiritpedia.co/get-app'));
  assert.doesNotMatch(m.html, /<img/);
});

test('D7: manage your listing goes to the account', () => {
  const m = claimApproved({ firstName: 'Jane', listingName: 'Tom & <Jerry>' });
  assert.equal(m.subject, 'You can now manage Tom & <Jerry> on Spiritpedia');
  assert.match(m.html, /Tom &amp; &lt;Jerry&gt;/);
  assertClean(claimApproved({}));
});

test('D9 and D10: the Guiding Star, and "by" only with a creator', () => {
  const got = reviewReceived({ firstName: 'Sam', title: 'The Power of Now', creatorName: 'Eckhart Tolle' });
  assert.match(got.text, /your thoughts on The Power of Now by Eckhart Tolle\./);
  assert.match(got.text, /Your Guiding Star\nand the Spiritpedia Constellation$/);
  assert.match(reviewReceived({ title: 'X' }).text, /your thoughts on X\./);
  const live = reviewApproved({ title: 'X', url: `${SITE}/books/x` });
  assert.match(live.text, /^Hello,/);
  assert.match(live.text, /View your review: https:\/\/www\.spiritpedia\.co\/books\/x/);
  assertClean(got);
  assertClean(live);
});

test('D12: the references, the time in UTC, and no reporter', () => {
  const m = reviewReported({
    title: 'The Power of Now',
    reviewId: 41,
    reportId: 7,
    reason: 'Spam or advertising',
    reportedAt: '2026-10-21T14:05:00Z',
    adminUrl: `${SITE}/admin/flags`,
  });
  assert.equal(m.subject, 'Review reported on The Power of Now');
  assert.match(m.text, /^Hello,/);
  assert.match(m.text, /Review reference: 41\nReport reference: 7\nReported reason: Spam or advertising\nReported at: 21 October 2026, 14:05 UTC/);
  assert.match(m.text, /The Spiritpedia team$/);
  assert.doesNotMatch(m.text, /With love/);
  assert.equal(formatWhen('nonsense'), 'not recorded');
});

import { OUTREACH_EMAILS, outreachEmail, practitionerFirstName } from './emailTemplates.js';

const LINKS = {
  profileUrl: 'https://www.spiritpedia.co/healers/jane-doe',
  claimUrl: 'https://www.spiritpedia.co/auth/claim?slug=jane-doe',
};

test('C1–C8: eight plain-text emails, removal in each, signed by Ross; C1 has one link and no app line', () => {
  assert.equal(OUTREACH_EMAILS, 8);
  const subjects = [];
  for (let n = 1; n <= 8; n += 1) {
    const m = outreachEmail(n, { firstName: 'Jane', ...LINKS });
    subjects.push(m.subject);
    assert.equal(m.html, undefined, `email ${n} must be text only`);
    assert.match(m.text, /^Hi Jane,\n\n/);
    assert.ok(m.text.includes(LINKS.profileUrl), `email ${n} profile link`);
    // C1: the listing link only, pointing to the page's "Is this you? Claim
    // this listing" button (owner, 23 and 26 Nov 2026), no app line (owner, 18 Nov 2026). C2–C8:
    // both links and the app line.
    assert.equal(m.text.includes(LINKS.claimUrl), n !== 1, `email ${n} claim link`);
    assert.equal(m.text.match(/https?:\/\/|spiritpedia\.co\/get-app/g).length, n === 1 ? 1 : 3, `email ${n} links`);
    assert.match(m.text, /remov|took it down/i, `email ${n} offers removal`);
    assert.match(
      m.text,
      n === 1
        ? /Just press 'Is this you\? Claim this listing' at the top of the page and sign in with this email address\.[\s\S]*With love,\nRoss$/
        : /With love,\nRoss\n\n—\nSpiritpedia is even better on the app: spiritpedia\.co\/get-app$/
    );
    assert.doesNotMatch(m.text, /\b(we|our|us)\b(?! can talk)/i, `email ${n} is in "I"`);
    assert.equal(m.text.match(/App Store/g)?.length ?? 0, n === 1 ? 1 : 0, `email ${n} mentions the stores in C1 only`);
    assert.doesNotMatch(m.text, /\[|\]|undefined|pay for/);
  }
  assert.deepEqual(subjects, [
    'Jane, a question about your work',
    'A place for your work on Spiritpedia',
    'Help people find the services you offer',
    'Let people get to know your work',
    'Give people a reason to return to your work',
    "I'd love to hear the story behind your work",
    'Your work, in your own words',
    'A final invitation from Spiritpedia',
  ]);
  assert.equal(outreachEmail(9, { firstName: 'Jane', ...LINKS }), null);
  // No usable first name: "Hello," and a subject without a name.
  assert.equal(outreachEmail(1, { firstName: '', ...LINKS }).subject, 'A question about your work');
});

// The practitioner C1–C8 against the owner's approved copy itself, as the
// shared sequence is (sharedJourney.test.mjs), so a drift in either is caught.
test('every practitioner email is the approved copy word for word', async () => {
  const fs = await import('node:fs');
  const doc = fs.readFileSync(new URL('../../docs/email-copy-2026-10-21.md', import.meta.url), 'utf8');
  const squash = (text) => text.replace(/\s+/g, ' ').trim();
  for (let n = 1; n <= 8; n += 1) {
    const start = doc.indexOf(`### C${n}\n`);
    const section = doc.slice(start, n < 8 ? doc.indexOf(`### C${n + 1}\n`) : doc.indexOf('## PART D'));
    const subject = section.match(/^Subject: (.+)$/m)[1].replace('[first name]', 'Jane');
    const body = section
      .slice(section.indexOf('Hi [first name],') + 'Hi [first name],'.length, section.indexOf('With love,\nRoss'))
      .replaceAll('[PROFILE LINK]', LINKS.profileUrl)
      .replaceAll('[CLAIM LINK]', LINKS.claimUrl);
    const m = outreachEmail(n, { firstName: 'Jane', ...LINKS });
    assert.equal(m.subject, subject, `C${n} subject`);
    assert.equal(squash(m.text.slice('Hi Jane,'.length, m.text.lastIndexOf('With love,'))), squash(body), `C${n} body`);
  }
});

test('C4–C8 put the two links on their own lines', () => {
  const m = outreachEmail(4, { firstName: '', ...LINKS });
  assert.match(m.text, /^Hello,/);
  assert.ok(m.text.includes(`View your listing: ${LINKS.profileUrl}\nClaim your profile: ${LINKS.claimUrl}`));
});

test('outreach first name skips titles; nothing usable means "Hello,"', () => {
  assert.equal(practitionerFirstName('Dr. Jane Smith'), 'Jane');
  assert.equal(practitionerFirstName('Prof Ann Lee'), 'Ann');
  assert.equal(practitionerFirstName('Jane'), 'Jane');
  assert.equal(practitionerFirstName('  '), '');
  assert.equal(practitionerFirstName(null), '');
});

import {
  accountDeleted,
  applicationDeclined,
  applicationReceived,
  claimDeclined,
  claimRequestReceived,
  ownershipCheck,
  reviewRejected,
} from './emailTemplates.js';

test('D2: the listing name in the subject, team sign-off', () => {
  const m = applicationReceived({ firstName: 'Jane', listingName: 'Jane Doe Healing' });
  assert.equal(m.subject, 'Thank you for sharing Jane Doe Healing with Spiritpedia');
  assert.match(m.text, /^Hi Jane,\n\nThank you for sharing Jane Doe Healing with Spiritpedia\.\n\nBefore it goes live, we simply check that the details are genuine and that the listing is really yours\./);
  assert.match(m.text, /There's nothing more you need to do for now\.\n\nWith love,\nThe Spiritpedia team$/);
  assertClean(applicationReceived({}));
});

test('D4, D8: the reason after "Reason:", "With love"; D11 plain', () => {
  const declined = applicationDeclined({ firstName: 'Jane', listingName: 'Jane Doe Healing', reason: 'Not a fit.' });
  const claim = claimDeclined({ firstName: 'Jane', listingName: 'Hay House', reason: 'Not a fit.' });
  const review = reviewRejected({ firstName: 'Sam', title: 'X', creatorName: 'Y', reason: 'Not a fit.' });
  for (const m of [declined, claim, review]) {
    assert.match(m.text, /\n\nReason: Not a fit\.\n\n/);
    assert.match(m.text, /\nThe Spiritpedia team$/);
    assertClean(m);
  }
  assert.match(declined.text, /We'd be glad to take another look\.\n\nWith love,\nThe Spiritpedia team$/);
  assert.match(claim.text, /^Hi Jane,\n\nWe weren't able to confirm that Hay House is yours to manage/);
  assert.match(claim.text, /we'll take another look\.\n\nWith love,\nThe Spiritpedia team$/);
  assert.match(review.text, /We read it carefully, but we aren't able to publish it\./);
  assert.doesNotMatch(review.text, /With love/);
  assert.equal(applicationDeclined({ reason: 'r' }).subject, 'About your Spiritpedia listing');
  assert.equal(claim.subject, 'About your request to manage Hay House');
  assert.equal(reviewRejected({ title: 'X', reason: 'r' }).subject, 'An update on your review of X');
});

test('D5: received, nothing more to submit', () => {
  const m = claimRequestReceived({ firstName: 'Jane', listingName: 'Hay House' });
  assert.equal(m.subject, "We've received your request to manage Hay House");
  assert.match(m.text, /You don't need to send another request\./);
  assertClean(m);
});

test('D6: "Hello,", the claimant, the listing and its link, and no access granted', () => {
  const m = ownershipCheck({
    claimantEmail: 'someone@example.com',
    listingName: 'Hay House',
    listingUrl: 'https://www.spiritpedia.co/publishers/hay-house',
  });
  assert.equal(m.subject, 'Please confirm a request to manage Hay House');
  assert.match(m.text, /^Hello,\n\nWe've received a request from someone@example\.com/);
  assert.match(m.text, /Hay House\nhttps:\/\/www\.spiritpedia\.co\/publishers\/hay-house/);
  assert.match(m.text, /No access has been granted/);
  assertClean(m);
});

test('D13: deleted, no more welcome or discovery emails', () => {
  const m = accountDeleted({ firstName: '' });
  assert.equal(m.subject, 'Your Spiritpedia account has been deleted');
  assert.match(m.text, /^Hello,/);
  assert.match(m.text, /love@spiritpedia\.co/);
  assertClean(m);
});
