-- 0058 — Who decided an owner's submission, and owner actions in the
-- listing's Change log (owner, 30 Nov 2026, after Asha Carolyn Young).
--
-- Asha added "Quantum-Touch Level 1" from her account on 29 Nov, the admin
-- approved it on 30 Nov, and the day before she had removed her old
-- "Quantum-Touch Level 1 Virtual Workshop: Becoming Energized". Neither
-- showed in Admin → Content → her listing → Change log, and the approval
-- recorded only its date.
--
--   1. content_submissions.decided_by: who approved or declined it (the
--      admin's name, ADMIN_NAME, or "Admin"). Written from now on by
--      /api/admin/submissions.
--   2. admin_edit_log takes three more actions: owner_add (an owner's new
--      item, approved), owner_edit (an owner's change, approved) and
--      owner_remove (an owner removed an item). The website writes them from
--      now on.
--   3. Backfill (on live: Asha's two): each approved submission and each
--      owner's removal so far goes into the Change log at the time it
--      happened. Past approvals are marked as decided by "Admin": there has
--      only ever been one admin sign-in.
--
-- No grant or policy changes. Dev first, then live. Safe to run again.
-- Check row at the end.


-- 1. Who decided ------------------------------------------------------------

ALTER TABLE public.content_submissions ADD COLUMN IF NOT EXISTS decided_by TEXT;
COMMENT ON COLUMN public.content_submissions.decided_by IS
  'Who approved or declined it (0058): the admin''s name. "Admin" for those decided before 0058.';

UPDATE public.content_submissions SET decided_by = 'Admin'
WHERE status IN ('approved', 'rejected') AND decided_by IS NULL;


-- 2. The Change log takes owner actions -------------------------------------

ALTER TABLE public.admin_edit_log DROP CONSTRAINT IF EXISTS admin_edit_log_action_check;
ALTER TABLE public.admin_edit_log ADD CONSTRAINT admin_edit_log_action_check
  CHECK (action IN ('edit', 'remove', 'remove_all', 'lock', 'unlock', 'owner_add', 'owner_edit', 'owner_remove'));

COMMENT ON TABLE public.admin_edit_log IS
  'The Change log of each listing (0053, 0058): edits and removals made in Admin → Content, the keep-minimal lock, and what its owner added, changed (once approved) or removed, with the rows before. Service role only: RLS on, no policies.';


-- 3. Backfill ---------------------------------------------------------------

INSERT INTO public.admin_edit_log (healer_slug, table_name, record_id, action, summary, after, note, created_by, created_at)
SELECT
  s.healer_slug,
  CASE s.content_type WHEN 'video' THEN 'videos' WHEN 'book' THEN 'books' WHEN 'course' THEN 'courses' ELSE 'free_resources' END,
  s.target_id,
  CASE s.kind WHEN 'new' THEN 'owner_add' ELSE 'owner_edit' END,
  CASE s.kind WHEN 'new' THEN 'Added by the owner, approved: ' ELSE 'Changed by the owner, approved: ' END
    || COALESCE(s.fields ->> 'title', 'an item'),
  jsonb_build_object('submission_id', s.id, 'submitted_at', s.created_at),
  'Recorded later (migration 0058)',
  COALESCE(s.decided_by, 'Admin'),
  s.decided_at
FROM public.content_submissions s
WHERE s.status = 'approved' AND s.healer_slug IS NOT NULL AND s.decided_at IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM public.admin_edit_log l
    WHERE l.action IN ('owner_add', 'owner_edit') AND l.after ->> 'submission_id' = s.id::text
  );

INSERT INTO public.admin_edit_log (healer_slug, table_name, record_id, action, summary, before, note, created_by, created_at)
SELECT
  r.healer_slug,
  CASE r.content_type WHEN 'video' THEN 'videos' WHEN 'book' THEN 'books' WHEN 'course' THEN 'courses' ELSE 'free_resources' END,
  NULL,
  'owner_remove',
  'Removed by the owner: ' || COALESCE(r.title, 'an item'),
  jsonb_build_object('removal_id', r.id, 'title', r.title, 'url', r.url),
  'Recorded later (migration 0058)',
  COALESCE(r.removed_by_name, 'The owner'),
  r.removed_at
FROM public.content_removals r
WHERE r.removed_by IS NOT NULL AND r.healer_slug IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM public.admin_edit_log l
    WHERE l.action = 'owner_remove' AND l.before ->> 'removal_id' = r.id::text
  );


-- Check -------------------------------------------------------------------
-- Expect on live: 1, 1, 1, 2 (Asha's approval and removal).
-- On dev: 1, 1, 0, 0.
--   decided_by column, the log takes owner actions, past decisions marked
--   "Admin", owner rows in the Change log.

SELECT
  (SELECT count(*) FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'content_submissions' AND column_name = 'decided_by') AS decided_by_column,
  (SELECT count(*) FROM pg_constraint
    WHERE conname = 'admin_edit_log_action_check' AND pg_get_constraintdef(oid) LIKE '%owner_remove%') AS log_takes_owner_actions,
  (SELECT count(*) FROM public.content_submissions WHERE status IN ('approved', 'rejected') AND decided_by = 'Admin') AS past_decisions_marked,
  (SELECT count(*) FROM public.admin_edit_log WHERE action IN ('owner_add', 'owner_edit', 'owner_remove')) AS owner_rows_in_log;
