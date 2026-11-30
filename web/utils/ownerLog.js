import { isMissingSchema } from '@/utils/journey';
import { TABLES } from '@/utils/contentSubmissions';

// WHAT AN OWNER DID, IN THE LISTING'S CHANGE LOG (owner, 30 Nov 2026;
// migration 0058, after Asha Carolyn Young): an owner's new item or change,
// once approved (owner_add, owner_edit, by the admin who approved it), and an
// item the owner removed (owner_remove). Admin → Content → listing → Change
// log shows them with the admin's own edits.
//
// Before 0058 the log refuses the new actions and content_submissions has no
// decided_by; both are left out quietly, and nothing else fails.

// The admin who decided, as the Change log names them.
export const adminName = () => process.env.ADMIN_NAME || 'Admin';

const WORD = { video: 'video', book: 'book', course: 'offering', free_resource: 'free resource' };

// → the admin_edit_log row for an approved submission.
export function approvalEntry({ submission, healerSlug, recordId, title, before = null, changes = null }) {
  const added = submission.kind === 'new';
  return {
    healer_slug: healerSlug,
    table_name: TABLES[submission.content_type],
    record_id: recordId ? String(recordId) : null,
    action: added ? 'owner_add' : 'owner_edit',
    summary: `${added ? 'Added' : 'Changed'} by the owner, approved: ${WORD[submission.content_type] || 'item'} “${title}”`,
    before,
    after: { submission_id: submission.id, submitted_at: submission.created_at, ...(changes ? { changes } : {}) },
    created_by: adminName(),
  };
}

// → the admin_edit_log row for an item the owner removed.
export function removalEntry({ contentType, item, healerSlug, removalId, ownerName }) {
  return {
    healer_slug: healerSlug,
    table_name: TABLES[contentType],
    record_id: String(item.id),
    action: 'owner_remove',
    summary: `Removed by the owner: ${WORD[contentType] || 'item'} “${item.title}”`,
    before: { ...item, removal_id: removalId ?? null },
    after: null,
    created_by: ownerName || 'The owner',
  };
}

export async function writeOwnerLog(supabase, entry) {
  if (!entry.healer_slug) return false;
  const { error } = await supabase.from('admin_edit_log').insert(entry);
  if (error && !isMissingSchema(error) && error.code !== '23514') console.error('[ownerLog] not logged:', error.message);
  return !error;
}

// Marks a submission decided, with who decided it once 0058 is in.
export async function markDecided(supabase, id, values, { onlyPending = false } = {}) {
  const run = (v) => {
    let q = supabase.from('content_submissions').update(v).eq('id', id);
    if (onlyPending) q = q.eq('status', 'pending');
    return q;
  };
  const { error } = await run({ ...values, decided_by: adminName() });
  if (error && isMissingSchema(error)) return run(values);
  return { error };
}
