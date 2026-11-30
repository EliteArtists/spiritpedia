// AN INCOMPLETE APPLICATION: one sent with "Skip for now". Shared by Admin
// (components/admin/queue.js), My Account and the finish-your-listing
// reminder (D14, /api/cron/account-emails). Pure, so tested
// (applicationState.test.mjs).
//
// INCOMPLETE is derived, not stored, and deliberately so.
//
// "Skip for now" on the setup form writes nothing but user_type, so those rows
// are indistinguishable from a finished application: both read 'pending'. They
// cannot be marked at the source either — the field-protection trigger pins
// verification_status against any ordinary caller, which is what stops a
// practitioner approving themselves, so the form could not write 'incomplete'
// even if asked to.
//
// Deriving it from the absence of the fields a listing cannot be built without
// costs nothing, needs no migration, and is self-correcting: the moment someone
// finishes the form they stop being incomplete.
//
// A name, and something to say about the work: the one form for everyone
// (migration 0020) asks for a description, and applications made before it
// asked for a modality instead, so either counts.
export function isIncomplete(profile) {
  if (profile.user_type !== 'practitioner') return false;
  if (profile.verification_status !== 'pending') return false;
  const said = (profile.bio || '').trim() || (profile.modality || '').trim();
  return !(profile.full_name || '').trim() || !said;
}
