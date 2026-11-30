import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isIncomplete } from './applicationState.js';

test('"Skip for now" is incomplete; a name and a description is not', () => {
  const skipped = { user_type: 'practitioner', verification_status: 'pending', full_name: null, bio: null, modality: null };
  assert.equal(isIncomplete(skipped), true);
  assert.equal(isIncomplete({ ...skipped, full_name: 'Jane' }), true);
  assert.equal(isIncomplete({ ...skipped, full_name: 'Jane', bio: 'Reiki in Leeds' }), false);
  assert.equal(isIncomplete({ ...skipped, full_name: 'Jane', modality: 'Reiki' }), false);
  assert.equal(isIncomplete({ ...skipped, verification_status: 'approved' }), false);
  assert.equal(isIncomplete({ ...skipped, user_type: 'explorer' }), false);
});
