// The approved wording (docs/email-copy-2026-10-21.md). Copy is final: change
// it there first, then here. Each function returns { subject, text, html } and
// sends nothing — utils/email.js does that — so every template is tested
// without Resend (emailTemplates.test.mjs).

import { SITE, greeting, renderEmail } from './emailParts.js';
import { APP_LINE, BADGES, STORES, getAppHref } from './appStores.js';

// "by [creator name]" is dropped entirely when there is no creator.
function by(creatorName) {
  return creatorName ? ` by ${creatorName}` : '';
}

/* ── B1. EXPLORER WELCOME, Day 0 ───────────────────────────────────────── */

// The website version ends with the app (owner, 16 Nov 2026): the line and
// both official badges, since an email can't tell the phone. PNG copies
// (public/email), because Gmail and Outlook don't show SVG. Each link goes
// through the counting address (/get-app/<store>?from=welcome_email).
const STORE_LABELS = { app_store: 'App Store', google_play: 'Google Play' };
const EMAIL_BADGES = STORES.map((store) => ({
  label: STORE_LABELS[store],
  src: `${SITE}${BADGES[store].email}`,
  alt: BADGES[store].alt,
  url: getAppHref(store, 'welcome_email', SITE),
}));

// platform is user_profiles.signup_platform. Only 'app' gets the app version;
// anything else, including an account from before migration 0021, gets the
// website's.
export function explorerWelcome({ firstName, platform }) {
  const body =
    platform === 'app'
      ? [
          'I am your guiding star. We met just a second ago.',
          "Wherever you are in Spiritpedia, tap me once and I'll bring you home. Tap and hold, and I'll take you straight to your Library, where everything you save is waiting for you.",
        ]
      : [
          'I am your guiding star.',
          'Your Library is where everything you save is waiting for you. You can open it using the floating My Library button on the website.',
        ];
  return renderEmail({
    subject: 'Welcome to Spiritpedia',
    blocks: [
      greeting(firstName),
      ...body,
      'As we get to know each other, the discoveries I share will become more personal.',
      ...(platform === 'app' ? [] : [`${APP_LINE}.`, { badges: EMAIL_BADGES }]),
    ],
    signOff: 'starFarewell',
  });
}

/* ── D1. PRACTITIONER WELCOME ──────────────────────────────────────────── */

export function practitionerWelcome({ firstName }) {
  const name = (firstName || '').trim();
  return renderEmail({
    subject: name ? `Welcome to Spiritpedia, ${name}` : 'Welcome to Spiritpedia',
    blocks: [
      greeting(name),
      "Welcome to Spiritpedia. We're glad you're here.",
      "You're joining a place where people can discover spiritual teachings, explore different approaches and find practitioners whose work speaks to them.",
      "Your account is where you can begin sharing your work and manage your presence on Spiritpedia. Before a listing goes live, we just check a few details to make sure it's genuinely yours.",
      "If you have a question along the way, simply reply. We're here to help.",
      { button: 'Visit your account', url: `${SITE}/account` },
    ],
  });
}

/* ── D14. FINISH YOUR LISTING (reminder) ───────────────────────────────── */

// Once, 3 days after sign-up, to an applicant who pressed "Skip for now" and
// hasn't finished (owner, 30 Nov 2026; /api/cron/account-emails). Signed by
// Ross, as the outreach emails are.
export function applicationReminder({ firstName }) {
  return renderEmail({
    subject: "Your Spiritpedia listing, whenever you're ready",
    blocks: [
      greeting(firstName),
      "A few days ago you started setting up your listing on Spiritpedia. There's no rush. Whenever you're ready, you can finish it from your account.",
      "It only takes a few minutes: your name, a few lines about your work and, if you like, your links and photos. Once it's in, we check a few details and let you know when your listing is live.",
      'In the meantime, your account works just like any other. You can explore, save what speaks to you in My Library and leave reviews.',
      { button: 'Finish your listing', url: `${SITE}/account` },
      "If you have a question, or you'd rather not have a listing after all, simply reply.",
    ],
    signOff: 'ross',
  });
}

/* ── D3. APPLICATION APPROVED (listing live) ───────────────────────────── */

export function applicationApproved({ firstName, listingName, listingUrl }) {
  const name = listingName || 'Your listing';
  return renderEmail({
    subject: `${name} is now live on Spiritpedia`,
    blocks: [
      greeting(firstName),
      listingName
        ? `Thank you for your patience. ${listingName} is now live on Spiritpedia.`
        : 'Thank you for your patience. Your listing is now live on Spiritpedia.',
      'People can now discover your work and explore the information you\'ve shared.',
      { button: 'View your listing', url: listingUrl },
      "You can manage your listing through your account. We're delighted to welcome your work to Spiritpedia.",
    ],
  });
}

/* ── D7. CLAIM APPROVED ────────────────────────────────────────────────── */

export function claimApproved({ firstName, listingName }) {
  const name = listingName || 'your listing';
  return renderEmail({
    subject: `You can now manage ${name} on Spiritpedia`,
    blocks: [
      greeting(firstName),
      `Your request to manage ${name} has been approved.`,
      "You can now sign in to your Spiritpedia account and manage the listing. Please take a look at the information already there and make any updates you'd like people to see.",
      { button: 'Manage your listing', url: `${SITE}/account` },
      // The app, once, as plain text (owner, 17 Nov 2026).
      `Spiritpedia is also on the App Store and Google Play: ${GET_APP}`,
      'If you need a hand, simply reply to this email.',
    ],
  });
}

/* ── D9. REVIEW RECEIVED ───────────────────────────────────────────────── */

export function reviewReceived({ firstName, title, creatorName }) {
  return renderEmail({
    subject: `We've received your review of ${title}`,
    blocks: [
      greeting(firstName),
      `Thank you for sharing your thoughts on ${title}${by(creatorName)}.`,
      "The Spiritpedia team will take a quick look before it goes live. I'll let you know as soon as it's up.",
      "Your experience could help another explorer decide what they'd like to discover next.",
    ],
    signOff: 'star',
  });
}

/* ── D10. REVIEW APPROVED ──────────────────────────────────────────────── */

export function reviewApproved({ firstName, title, creatorName, url }) {
  return renderEmail({
    subject: `Your review of ${title} is now live`,
    blocks: [
      greeting(firstName),
      `Your review of ${title}${by(creatorName)} has been approved by the Spiritpedia team and is now live.`,
      'Thank you for adding your voice. Your perspective may help someone else find their next discovery.',
      { button: 'View your review', url },
    ],
    signOff: 'star',
  });
}

/* ── D12. REVIEW REPORTED (to the admin) ───────────────────────────────── */

// Admin only. Nothing about the reporter is in it, so it can never be passed
// on to the reviewed practitioner by mistake.
export function reviewReported({ title, reviewId, reportId, reason, reportedAt, adminUrl }) {
  return renderEmail({
    subject: `Review reported on ${title}`,
    blocks: [
      'Hello,',
      'A review has been reported and needs assessment.',
      [
        `Item: ${title}`,
        `Review reference: ${reviewId ?? 'not recorded'}`,
        `Report reference: ${reportId}`,
        `Reported reason: ${reason}`,
        `Reported at: ${formatWhen(reportedAt)}`,
      ].join('\n'),
      { button: 'Review report in admin', url: adminUrl },
      'A report is a request for assessment. It does not, by itself, mean the review should be removed.',
    ],
    signOff: 'plain',
  });
}

// "21 October 2026, 14:05 UTC". UTC rather than a guess at the reader's zone.
export function formatWhen(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'not recorded';
  const day = date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const time = date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' });
  return `${day}, ${time} UTC`;
}

/* ── C1–C8. PRACTITIONER OUTREACH ──────────────────────────────────────── */

// The first name in a listing's name, past any title: "Dr Jane Smith" → Jane.
// '' when there is nothing usable, and the greeting is then "Hello,".
const TITLES = new Set(['dr', 'mr', 'mrs', 'ms', 'miss', 'mx', 'prof', 'professor', 'rev', 'revd', 'sir', 'dame']);
export function practitionerFirstName(listingName) {
  const words = (listingName || '').trim().split(/\s+/).filter(Boolean);
  const first = words.find((word) => !TITLES.has(word.toLowerCase().replace(/\.$/, '')));
  return first || '';
}

// What an outreach greeting calls a listing (owner, 11 Nov 2026). A person
// (entity_type individual, or none: it predates the column) by their first
// name. A channel, app, organisation, school or publisher is not a person, so
// '' and the greeting says "Hello," — never "Hi White," to White Tiger Qigong.
export function outreachFirstName(entityType, listingName) {
  return !entityType || entityType === 'individual' ? practitionerFirstName(listingName) : '';
}

// Removal and stopping are offered in every email, and nothing promises
// bookings, exposure or prices: the wording is the approved copy, unchanged.
//
// ROSS'S VOICE (owner, 18 Nov 2026): every outreach email, both sequences, is
// written in "I", signed "Ross" and sent as "Ross at Spiritpedia". Email 1 has
// a personal subject and only the listing link: the listing page's "Is this
// you? Claim this listing" button is named instead (owner, 26 Nov 2026: three
// short paragraphs, the listing, that it's theirs to manage, and removal by
// reply), and there is no app footer (the app is mentioned in words). A
// subject may be a function of the email's fields.
const OUTREACH = {
  1: {
    subject: ({ firstName }) => (firstName ? `${firstName}, a question about your work` : 'A question about your work'),
    body: ({ profileUrl }) => [
      'I came across your work on social sites and wanted to get in contact.',
      "Spiritpedia is a place where people can discover spiritual teachers and practitioners, explore their work and find out how to book their services. It's free to use, on the web and on the App Store and Google Play. I'd love to interview you about what you do and the people you help. Would you be open to a conversation? You can simply reply to this email.",
      `I've also made a short public listing for you from information available online: ${profileUrl}`,
      "The listing is yours to manage, for free. Just press 'Is this you? Claim this listing' at the top of the page and sign in with this email address. You can then change, add or remove anything on it yourself, whenever you like.",
      "You haven't joined Spiritpedia or approved the listing, so if you'd rather I took it down, or something isn't right, just reply and I'll sort it. The interview is entirely optional.",
    ],
  },
  2: {
    subject: 'A place for your work on Spiritpedia',
    body: ({ profileUrl, claimUrl }) => [
      'I wanted to follow up on my invitation to Spiritpedia.',
      "People can explore the work of Eckhart Tolle, Abraham Hicks, Ram Dass and other established teachers here, alongside practitioners they may be discovering for the first time. I'd love your work to be part of that discovery.",
      `I've created a short public listing for you, but you haven't joined or approved it. You can view it here: ${profileUrl}.`,
      `If you'd like to take charge of it, you can claim it here: ${claimUrl}.`,
      "If you'd prefer me to remove it or stop these emails, simply reply and I'll take care of it.",
    ],
  },
  3: {
    subject: 'Help people find the services you offer',
    body: ({ profileUrl, claimUrl }) => [
      "Finding a practitioner often starts with a question: who can help me with what I'm going through?",
      'Spiritpedia brings spiritual teachings and practitioner services into the same place. Someone exploring a subject that matters to them can discover a practitioner whose work speaks to that interest, then find out how to get in touch or book a session.',
      "I'd love people to discover what you offer, whether you work online or in person.",
      `Here's the public listing I made for you: ${profileUrl}.`,
      `You can claim it here: ${claimUrl}.`,
      "If you'd prefer me to remove it or stop these emails, simply reply.",
    ],
  },
  4: {
    subject: 'Let people get to know your work',
    body: ({ profileUrl, claimUrl }) => [
      'Before someone books a session, they may want to understand your approach and get a feel for the person behind the work.',
      'A Spiritpedia profile can bring your introduction, videos, resources and links together, giving people a place to explore before they get in touch.',
      "The short public listing I created for you is only a starting point. I'd love you to take charge of how your work is represented.",
      links(profileUrl, claimUrl),
      'My invitation to an interview is still open too. If that interests you, just reply.',
      "If you'd prefer me to remove the listing or stop these emails, reply and I'll take care of it.",
    ],
  },
  5: {
    subject: 'Give people a reason to return to your work',
    body: ({ profileUrl, claimUrl }) => [
      'Not everyone is ready to book a session the first time they discover a practitioner.',
      'They might want to watch a video, explore a resource or simply save your profile for another day. On Spiritpedia, people can keep their favourites in their own Library, making it easier to return to the work that interests them.',
      'Your listing gives them somewhere to begin, and somewhere to come back to when they want to learn more or get in touch.',
      links(profileUrl, claimUrl),
      "If you'd prefer me to remove the listing or stop these emails, simply reply.",
    ],
  },
  6: {
    subject: "I'd love to hear the story behind your work",
    body: ({ profileUrl, claimUrl }) => [
      'What brought you to the work you do today?',
      "That's part of what I'd love to explore in an interview: how you began, what your approach involves, and what you'd like people to understand before working with you.",
      "It's a chance for people to hear from you directly and get to know the person behind the profile.",
      "If you're interested, reply and we can talk about what would work for you. You don't need to claim your listing to discuss an interview, and you don't need to do an interview to claim it.",
      links(profileUrl, claimUrl),
      "If you'd prefer me to remove the listing or stop these emails, simply reply.",
    ],
  },
  7: {
    subject: 'Your work, in your own words',
    body: ({ profileUrl, claimUrl }) => [
      "The public listing I created uses information available online. It may not tell the whole story of your work, and I haven't assumed that you approve it.",
      'Claiming the listing begins the process of putting you in charge of how your work is represented on Spiritpedia.',
      "Perhaps there's something you'd like to clarify about your approach, the services you offer or how people should contact you. I'd love the page to reflect what you want people to know.",
      links(profileUrl, claimUrl),
      "You can also reply with a correction or removal request without claiming anything. If you'd like me to stop these emails, just let me know.",
    ],
  },
  8: {
    subject: 'A final invitation from Spiritpedia',
    body: ({ profileUrl, claimUrl }) => [
      'This is my final follow-up about your Spiritpedia listing.',
      "I'd still love to welcome you and hear about your work. If you'd like to speak with me about an interview, simply reply. You're welcome to claim your profile whether or not you choose to be interviewed.",
      links(profileUrl, claimUrl),
      "If the timing isn't right, there's nothing you need to do. I won't send any more reminders in this sequence.",
      "If you'd like the public listing removed, reply and I'll take care of it.",
    ],
  },
};

// Under the sign-off of every outreach email from email 2 on, both
// sequences, every kind (owner, 17 Nov 2026; not email 1 since 18 Nov). Plain text: the address is written out short, as the
// owner gave it, and mail clients make it a link.
const GET_APP = 'spiritpedia.co/get-app';
const APP_FOOTER = { text: `${APP_LINE}: ${GET_APP}` };

function links(profileUrl, claimUrl) {
  return `View your listing: ${profileUrl}\nClaim your profile: ${claimUrl}`;
}

export const OUTREACH_EMAILS = Object.keys(OUTREACH).length;

// Email 1 carries one link and no footer; the rest carry the app line.
const outreachFooter = (n) => (n === 1 ? null : APP_FOOTER);
const subjectOf = (template, fields) =>
  typeof template.subject === 'function' ? template.subject(fields) : template.subject;

// PLAIN TEXT ONLY: { subject, text }, no html. A multipart email with markup
// is what Gmail's tabbed inbox files under Promotions, where cold outreach
// goes unseen; the links are written out in full and mail clients make
// them clickable. null for a number with no template.
export function outreachEmail(n, { firstName, profileUrl, claimUrl }) {
  const template = OUTREACH[n];
  if (!template) return null;
  const subject = subjectOf(template, { firstName: (firstName || '').trim() });
  const { text } = renderEmail({
    subject,
    blocks: [greeting(firstName), ...template.body({ profileUrl, claimUrl })],
    signOff: 'ross',
    footer: outreachFooter(n),
  });
  return { subject, text };
}

/* ── C1–C8, SHARED. CHANNELS, APPS, ORGANISATIONS, SCHOOLS, PUBLISHERS ─── */

// One sequence for the five kinds that are not a person, with the kind's own
// words dropped in (docs/email-copy-2026-11-11-shared-journey.md, the owner's
// approved copy, unchanged except "Claim your listing:" wherever the copy has
// "Claim your profile:", owner 11 Nov 2026). Same days, same sender, same
// plain text and the same sign-off as the practitioner journey; the greeting
// is always "Hello,". The practitioner sequence above is separate and stays
// as it is.
//
// Nothing here starts a journey: which kinds may be emailed is
// utils/journey.js → OUTREACH_KINDS_APPROVED (every kind since 17 Nov 2026).

// [listing kind]
export const LISTING_KIND_WORDS = {
  channel: 'channel',
  app: 'app',
  organisation: 'organisation',
  school: 'school',
  publisher: 'publishing house',
};

// [listing detail], C4 only, from what is actually on the listing (stored
// relationships, never inferred): `facts` is { videos, episodes, teachers,
// books }, counts read by utils/journey.js → listingFacts. Without the
// relationship a kind's sentence needs, the complete fallback sentence. An
// app always has its own sentence.
export function listingDetail(kind, facts = {}) {
  const word = LISTING_KIND_WORDS[kind];
  const fallback = `Your listing introduces your ${word} and gives people a place to find out more about your work.`;
  if (kind === 'app') return 'Your listing introduces your app, its approach and where people can find out more.';
  if (kind === 'channel') {
    const things =
      facts.videos > 0 && facts.episodes > 0
        ? 'videos and episodes'
        : facts.videos > 0
          ? 'videos'
          : facts.episodes > 0
            ? 'episodes'
            : null;
    return things
      ? `Your listing brings together an introduction to your channel and the ${things} listed on Spiritpedia.`
      : fallback;
  }
  if (kind === 'organisation' || kind === 'school') {
    return facts.teachers > 0
      ? `Your listing brings together an introduction to your ${word} and the teachers linked to it.`
      : fallback;
  }
  if (kind === 'publisher') {
    return facts.books > 0
      ? 'Your listing brings together an introduction to your publishing house and the books Spiritpedia lists from your catalogue.'
      : fallback;
  }
  return fallback;
}

function listingLinks(listingUrl, claimUrl) {
  return `View your listing: ${listingUrl}\nClaim your listing: ${claimUrl}`;
}

const SHARED_OUTREACH = {
  1: {
    subject: ({ name }) => `A question for ${name}`,
    body: ({ kind, name, listingUrl }) => [
      `I came across your ${kind} and wanted to get in contact.`,
      "Spiritpedia is a place where people can discover spiritual teachings, communities and resources. It's free to use, on the web and on the App Store and Google Play. I'd love to speak with someone from your team about your work and the people it's intended for. Would you be open to a conversation? You can simply reply to this email.",
      `I've made a free public listing for ${name} from information available online: ${listingUrl}`,
      "The listing is yours to manage, for free. Just press 'Is this you? Claim this listing' at the top of the page and sign in with this email address. You can then change, add or remove anything on it yourself, whenever you like.",
      "You haven't joined Spiritpedia or approved the listing, so if you'd rather I took it down, or something isn't right, just reply and I'll sort it. The interview is entirely optional.",
      'To stop these emails, simply reply.',
    ],
  },
  2: {
    subject: 'A place for your work on Spiritpedia',
    body: ({ kind, name, listingUrl, claimUrl }) => [
      `I'm following up about the free public listing I created for ${name}.`,
      'Spiritpedia brings together spiritual teachers, communities and resources. People can explore familiar voices such as Eckhart Tolle and Ram Dass, then discover other work connected to their interests.',
      `Your listing gives them a way to find out about your ${kind}. You haven't joined Spiritpedia or approved it.`,
      listingLinks(listingUrl, claimUrl),
      'You can also reply with any corrections, without claiming it.',
      "If you'd prefer me to remove it or stop these emails, simply reply and I'll take care of it.",
    ],
  },
  3: {
    subject: 'Help people find what you offer',
    body: ({ name, listingUrl, claimUrl }) => [
      'People arrive at Spiritpedia looking for spiritual teachings, resources and places to explore.',
      `I'm contacting you about the free public listing I created for ${name}. It gives people interested in your area of work a place to learn what you offer and follow the links to find out more.`,
      "You haven't joined Spiritpedia or approved the listing. You're welcome to claim it or reply with anything that needs correcting.",
      listingLinks(listingUrl, claimUrl),
      "If you'd prefer me to remove it or stop these emails, simply reply.",
    ],
  },
  4: {
    subject: 'Let people get to know your work',
    body: ({ name, detail, listingUrl, claimUrl }) => [
      'Before people explore something new, they may want to understand its approach and the people behind it.',
      "That's part of what Spiritpedia is for: helping people discover spiritual teachings, communities and resources.",
      `I'm following up about the free public listing I made for ${name}. ${detail}`,
      "You haven't joined or approved the listing. You can claim it to begin managing how your work is represented, or reply with corrections.",
      listingLinks(listingUrl, claimUrl),
      'My invitation to speak with someone from your team is still open too.',
      "If you'd prefer me to remove the listing or stop these emails, reply and I'll take care of it.",
    ],
  },
  5: {
    subject: 'Give people a reason to return to your work',
    body: ({ name, listingUrl, claimUrl }) => [
      'People may discover your work before they have time to explore it fully.',
      'On Spiritpedia, a place for discovering spiritual teachings and resources, they can save favourites in their own Library and return another day.',
      `I'm following up about the free public listing I created for ${name}. It gives people somewhere to begin and somewhere to return to when they want to explore further.`,
      "You haven't joined or approved it. You can claim the listing or reply with corrections.",
      listingLinks(listingUrl, claimUrl),
      "If you'd prefer me to remove the listing or stop these emails, simply reply.",
    ],
  },
  6: {
    subject: "I'd love to hear the story behind your work",
    body: ({ name, listingUrl, claimUrl }) => [
      `How did ${name} begin, and what would you like people to understand about its work?`,
      "I'm Ross, from Spiritpedia. Spiritpedia helps people discover spiritual teachings, communities and resources, and I'd love to explore those questions with someone you nominate for an interview.",
      `I previously created a free public listing for you: ${listingUrl}. You haven't joined Spiritpedia or approved it. You can claim it here: ${claimUrl}, or reply with corrections.`,
      "You don't need to claim your listing to discuss an interview, and you don't need to do an interview to claim it.",
      "If you'd prefer me to remove the listing or stop these emails, simply reply.",
    ],
  },
  7: {
    subject: 'Your work, in your own words',
    body: ({ name, listingUrl, claimUrl }) => [
      `I'm following up about the free public listing I created for ${name} on Spiritpedia, a spiritual discovery platform.`,
      "It uses information available online and may not tell the whole story. You haven't joined Spiritpedia, and I haven't assumed that you approve the listing.",
      "Claiming it begins the process of putting your team in charge of how your work is represented. I'd welcome any clarification about your approach, the information shown or how people should contact you.",
      listingLinks(listingUrl, claimUrl),
      "You can also reply with a correction or removal request without claiming anything. If you'd like me to stop these emails, just let me know.",
    ],
  },
  8: {
    subject: 'A final invitation from Spiritpedia',
    body: ({ name, listingUrl, claimUrl }) => [
      `This is my final follow-up about the free public listing I created for ${name} on Spiritpedia, a place to discover spiritual teachings, communities and resources.`,
      "You haven't joined Spiritpedia or approved the listing. You're welcome to claim it or reply with corrections. If someone from your team would like to discuss an interview, I'd still be glad to hear from you. Taking part is optional.",
      listingLinks(listingUrl, claimUrl),
      "If the timing isn't right, there's nothing you need to do. I won't send any more reminders in this sequence.",
      'To stop these emails, simply reply.',
      "If you'd like the public listing removed, reply and I'll take care of it.",
    ],
  },
};

// PLAIN TEXT ONLY, like outreachEmail: { subject, text }. null for a kind
// with no shared wording (an individual has its own sequence), a number with
// no template, or a listing with no name or links: an email is never sent
// with a gap where a placeholder was.
export function sharedOutreachEmail(n, { kind, listingName, profileUrl, claimUrl, facts }) {
  const template = SHARED_OUTREACH[n];
  const word = LISTING_KIND_WORDS[kind];
  const name = (listingName || '').trim();
  if (!template || !word || !name || !profileUrl || !claimUrl) return null;
  const subject = subjectOf(template, { name });
  const { text } = renderEmail({
    subject,
    blocks: [
      greeting(''),
      ...template.body({ kind: word, name, listingUrl: profileUrl, claimUrl, detail: listingDetail(kind, facts) }),
    ],
    signOff: 'ross',
    footer: outreachFooter(n),
  });
  return { subject, text };
}

/* ── D2. APPLICATION RECEIVED ──────────────────────────────────────────── */

export function applicationReceived({ firstName, listingName }) {
  const name = listingName || 'your listing';
  return renderEmail({
    subject: `Thank you for sharing ${name} with Spiritpedia`,
    blocks: [
      greeting(firstName),
      `Thank you for sharing ${name} with Spiritpedia.`,
      "Before it goes live, we simply check that the details are genuine and that the listing is really yours. It's a quick check, and we'll be in touch as soon as it's done, or if we need anything from you.",
      "There's nothing more you need to do for now.",
    ],
  });
}

/* ── D4. APPLICATION DECLINED ──────────────────────────────────────────── */

// reason is what the admin wrote for the applicant, never a private note.
export function applicationDeclined({ firstName, listingName, reason }) {
  return renderEmail({
    subject: 'About your Spiritpedia listing',
    blocks: [
      greeting(firstName),
      listingName
        ? `Thank you for sharing ${listingName} with us.`
        : 'Thank you for sharing your listing with us.',
      "We weren't able to confirm the details we needed, so we can't publish the listing just yet.",
      `Reason: ${reason}`,
      "If you can help us with this, simply reply. We'd be glad to take another look.",
    ],
  });
}

/* ── D5. CLAIM REQUEST RECEIVED ────────────────────────────────────────── */

export function claimRequestReceived({ firstName, listingName }) {
  const name = listingName || 'a listing';
  return renderEmail({
    subject: `We've received your request to manage ${name}`,
    blocks: [
      greeting(firstName),
      `Thank you for asking to manage ${name} on Spiritpedia.`,
      'Before we hand over access, we just check that the listing is really yours. It protects you as much as anyone. We may contact you, or the email address shown on the listing, to confirm.',
      "We'll be in touch as soon as it's done. You don't need to send another request.",
    ],
  });
}

/* ── D6. OWNERSHIP CONFIRMATION ────────────────────────────────────────── */

// To the listing's own published address, never the claimant's. A reply is
// read by the admin; nothing in it grants access by itself.
export function ownershipCheck({ claimantEmail, listingName, listingUrl }) {
  return renderEmail({
    subject: `Please confirm a request to manage ${listingName}`,
    blocks: [
      'Hello,',
      `We've received a request from ${claimantEmail} to manage this Spiritpedia listing:`,
      `${listingName}\n${listingUrl}`,
      'Before we give anyone access, please reply to confirm whether this person is authorised to manage the listing on your behalf.',
      "If that's you, simply tell us that you made the request.",
      "If you don't recognise the request, let us know. No access has been granted through this request, and we won't approve it without completing our checks.",
    ],
    signOff: 'plain',
  });
}

/* ── D8. CLAIM DECLINED ────────────────────────────────────────────────── */

export function claimDeclined({ firstName, listingName, reason }) {
  const name = listingName || 'the listing';
  return renderEmail({
    subject: `About your request to manage ${name}`,
    blocks: [
      greeting(firstName),
      `We weren't able to confirm that ${name} is yours to manage, so we haven't been able to give you access just yet.`,
      `Reason: ${reason}`,
      "If you can help us confirm it, simply reply and we'll take another look.",
    ],
  });
}

/* ── D11. REVIEW REJECTED ──────────────────────────────────────────────── */

export function reviewRejected({ firstName, title, creatorName, reason }) {
  return renderEmail({
    subject: `An update on your review of ${title}`,
    blocks: [
      greeting(firstName),
      `Thank you for taking the time to review ${title}${by(creatorName)}.`,
      "We read it carefully, but we aren't able to publish it.",
      `Reason: ${reason}`,
      "If you think we've misunderstood your review, simply reply.",
    ],
    signOff: 'plain',
  });
}

/* ── D13. ACCOUNT DELETED ──────────────────────────────────────────────── */

export function accountDeleted({ firstName }) {
  return renderEmail({
    subject: 'Your Spiritpedia account has been deleted',
    blocks: [
      greeting(firstName),
      'Your Spiritpedia account has been deleted.',
      "You won't receive any further welcome or personalised discovery emails for this account.",
      "If you didn't request this deletion, please contact us at love@spiritpedia.co.",
    ],
    signOff: 'plain',
  });
}

/* ── B2. TIERS, Day 4 ──────────────────────────────────────────────────── */

// Explorers only (/api/cron/account-emails decides who). Same wording for app
// and website. unsubscribeUrl is the account's own one-click link; the line
// it sits on is the only thing here that is not the approved copy.
export function explorerDay4({ firstName, unsubscribeUrl }) {
  return renderEmail({
    subject: 'Follow the superheroes. Discover your local heroes.',
    blocks: [
      greeting(firstName),
      "Let me introduce you to some of the people you'll meet in Spiritpedia.",
      { heading: 'Superheroes' },
      'A worldwide reach with over a million followers across social media. You may recognise a few familiar faces here—and find more of their work to explore.',
      { heading: 'Luminaries' },
      'Hundreds of thousands of followers: the superstars of the future. Perhaps your next favourite teacher is waiting among them.',
      { heading: 'Local Heroes' },
      "Practitioners available in your area. Set your area to discover who's nearby, or explore practitioners offering online sessions.",
      'These groups describe reach and recognition. Someone just beginning to share their work could have something meaningful to offer you.',
      "And among our Timeless Teachers, you'll find the Ascended Masters: teachers whose legacies live on through the wisdom they left behind.",
      "Start with someone familiar, or let curiosity introduce you to someone new. Save the people and discoveries you'd like to return to—I'll help you find your way.",
      { button: 'Explore Spiritpedia', url: `${SITE}/` },
    ],
    signOff: 'starFarewell',
    footer: {
      text: "You're receiving this because you have a Spiritpedia account.",
      linkText: 'Unsubscribe from these emails',
      url: unsubscribeUrl,
    },
  });
}
