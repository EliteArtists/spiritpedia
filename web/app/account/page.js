'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import SiteLogo from '@/components/SiteLogo';
import { getUser, signOut, supabaseAuth } from '@/utils/supabaseAuth';
import PractitionerDashboard from '@/components/PractitionerDashboard';
import PublisherDashboard from '@/components/PublisherDashboard';
import BlockedReviewers from '@/components/BlockedReviewers';
import DeleteAccount from '@/components/DeleteAccount';
import LearningSwitch from '@/components/LearningSwitch';
import EmailPreferencesSwitch from '@/components/EmailPreferencesSwitch';
import { accountTypeLabel } from '@/utils/accountType';
import { isIncomplete } from '@/utils/applicationState';

const SUPPORT_EMAIL = 'love@spiritpedia.co';

// What each verification state means to the person waiting on it. Kept together
// so the three cases read as one set and none can quietly drift in tone.
const STATUS_NOTICES = {
  // "Skip for now" on the setup form (owner, 30 Nov 2026): nothing is waiting
  // for review yet, so it doesn't say it is. The finish-your-listing reminder
  // (D14) points here.
  incomplete: {
    className: 'border-violet-400/30 bg-violet-400/5 text-violet-100',
    title: 'Your listing isn’t finished yet',
    body: 'Whenever you’re ready, add your name and a few lines about your work, and we’ll take a look. Meanwhile your account works as usual: explore, save to My Library and leave reviews.',
    action: { href: '/auth/practitioner-setup', label: 'Finish your listing →' },
  },
  pending: {
    className: 'border-amber-400/30 bg-amber-400/5 text-amber-200',
    title: 'Your profile is under review',
    body: 'We are reading it properly. You will hear from us within a few days.',
  },
  approved: {
    className: 'border-emerald-400/30 bg-emerald-400/5 text-emerald-200',
    title: 'Your profile is live',
    body: 'Your work is listed on Spiritpedia.',
  },
  rejected: {
    className: 'border-red-400/30 bg-red-400/5 text-red-200',
    title: 'Your application was not approved',
    body: `Contact us at ${SUPPORT_EMAIL} and we will look at it again.`,
    // A rejection should not read as a closed door. The setup form loads their
    // existing answers, so this is an edit rather than starting again.
    footnote: 'You can update your details and resubmit at any time.',
    action: { href: '/auth/practitioner-setup', label: 'Update and resubmit →' },
  },
};

export default function AccountPage() {
  const router = useRouter();
  const [state, setState] = useState({ status: 'checking' });
  const [signingOut, setSigningOut] = useState(false);
  // Bumped by "Try again" to run the check once more.
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      // getUser() rather than getSession(): this page decides whether to show
      // someone their own account, so the answer has to come from Supabase
      // rather than from whatever the browser's storage claims. A session it
      // refuses is cleared by getUser(), so /auth/signup does not send them
      // straight back here.
      const { data: user, error } = await getUser();
      if (cancelled) return;
      // Not known (offline, Supabase down): say so and offer to try again.
      // Redirecting would bounce off /auth/signup, which still sees the
      // saved session, and back here — the loop this replaces.
      if (error) {
        setState({ status: 'unreachable' });
        return;
      }
      if (!user) {
        router.replace('/auth/signup');
        return;
      }

      // Read through the auth client — RLS only returns this row to its owner,
      // and the anonymous client would see nothing at all.
      const { data: profile } = await supabaseAuth
        .from('user_profiles')
        .select('user_type, verification_status, linked_healer_slug, linked_publisher_id, full_name, bio, modality')
        .eq('id', user.id)
        .maybeSingle();

      // The listing says what they were approved as (person, channel, app,
      // organisation). Listings are public, so the auth client can read it.
      let entityType = null;
      if (profile?.linked_healer_slug) {
        const { data: listing } = await supabaseAuth
          .from('healers')
          .select('entity_type')
          .eq('healer_slug', profile.linked_healer_slug)
          .maybeSingle();
        entityType = listing?.entity_type ?? null;
      }

      if (cancelled) return;
      setState({ status: 'ready', email: user.email, userId: user.id, profile: profile || null, entityType });
    })();

    return () => {
      cancelled = true;
    };
  }, [router, attempt]);

  const onSignOut = useCallback(async () => {
    if (signingOut) return;
    setSigningOut(true);
    await signOut();
    // replace, not push: the back button should not return to a page that now
    // bounces straight to sign-in.
    router.replace('/');
  }, [signingOut, router]);

  if (state.status === 'checking' || state.status === 'unreachable') {
    return (
      <main className="min-h-screen bg-[#0a0f1d] text-white">
        <nav className="border-b border-white/10">
          <div className="mx-auto flex max-w-7xl items-center px-6 py-4">
            <SiteLogo />
          </div>
        </nav>
        {state.status === 'checking' ? (
          <p className="mx-auto max-w-3xl px-6 py-20 text-center text-sm text-gray-500">
            Checking your session…
          </p>
        ) : (
          <div className="mx-auto max-w-3xl px-6 py-20 text-center">
            <p className="text-sm text-gray-400">We couldn’t reach your account just now.</p>
            <button
              type="button"
              onClick={() => {
                setState({ status: 'checking' });
                setAttempt((n) => n + 1);
              }}
              className="mt-4 rounded-full border border-white/15 px-5 py-2 text-sm text-white transition-colors hover:border-white/40"
            >
              Try again
            </button>
          </div>
        )}
      </main>
    );
  }

  // A missing profile row is treated as an explorer rather than as an error.
  // The row is created at verification, but someone whose migration failed
  // should still see a working account page, not a broken one.
  const userType = state.profile?.user_type === 'practitioner' ? 'practitioner' : 'explorer';
  const isPractitioner = userType === 'practitioner';
  const status = state.profile?.verification_status;

  // A rejection reverts the account to explorer, so the notice cannot be gated
  // on being a practitioner any more — the one person who most needs to read it
  // is no longer one. Pending and approved stay practitioner-only.
  const notice =
    status === 'rejected'
      ? STATUS_NOTICES.rejected
      : isPractitioner && state.profile && isIncomplete(state.profile)
        ? STATUS_NOTICES.incomplete
        : isPractitioner
          ? STATUS_NOTICES[status]
          : null;

  // An approved practitioner gets the dashboard instead of the account summary.
  // Same URL, no redirect and no link to follow — the page simply renders
  // differently for them. Every other state below is untouched.
  const healerSlug = state.profile?.linked_healer_slug;
  // A publisher's account (migration 0020) has its own, smaller dashboard.
  const publisherId = state.profile?.linked_publisher_id;
  const showDashboard = isPractitioner && status === 'approved' && Boolean(healerSlug || publisherId);
  const typeLabel =
    notice === STATUS_NOTICES.incomplete
      ? 'Practitioner (listing not finished)'
      : accountTypeLabel({ userType, status, healerSlug, publisherId, entityType: state.entityType });

  return (
    <main className="min-h-screen bg-[#0a0f1d] text-white">
      <nav className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center px-6 py-4">
          <SiteLogo />
        </div>
      </nav>

      <div className={`mx-auto px-6 py-14 ${showDashboard ? 'max-w-3xl' : 'max-w-xl'}`}>
        <h1 className="text-3xl font-bold">{showDashboard ? 'Your work' : 'My Account'}</h1>

        {showDashboard && (
          <>
            <p className="mt-1 text-sm text-gray-500">
              Signed in as {state.email} · {typeLabel}
              {healerSlug && (
                <>
                  {' · '}
                  <Link
                    href={`/healers/${healerSlug}`}
                    className="text-[#a78bfa] transition-colors hover:text-white"
                  >
                    View your public profile →
                  </Link>
                </>
              )}
            </p>

            <div className="mt-8">
              {healerSlug ? (
                <PractitionerDashboard email={state.email} />
              ) : (
                <PublisherDashboard />
              )}
            </div>

            <div className="mt-8">
              <LearningSwitch userId={state.userId} />
            </div>

            <div className="mt-10">
              <button
                type="button"
                onClick={onSignOut}
                disabled={signingOut}
                className="w-full rounded-full px-6 py-3 text-sm font-semibold text-gray-500 transition-colors hover:text-white disabled:opacity-50"
              >
                {signingOut ? 'Signing out…' : 'Sign out'}
              </button>
            </div>
          </>
        )}

        {!showDashboard && (
        <dl className="mt-8 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#111827]">
          {state.profile?.full_name && (
            <div className="flex items-center justify-between gap-4 px-5 py-4">
              <dt className="text-sm text-gray-500">Name</dt>
              <dd className="text-sm font-medium text-white">{state.profile.full_name}</dd>
            </div>
          )}
          <div className="flex items-center justify-between gap-4 px-5 py-4">
            <dt className="text-sm text-gray-500">Email</dt>
            <dd className="break-all text-right text-sm font-medium text-white">{state.email}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 px-5 py-4">
            <dt className="text-sm text-gray-500">Account type</dt>
            <dd className="text-sm font-medium text-white">
              {typeLabel}
            </dd>
          </div>
        </dl>
        )}

        {!showDashboard && notice && (
          <div className={`mt-6 rounded-2xl border p-5 text-left ${notice.className}`}>
            <p className="text-sm font-semibold">{notice.title}</p>
            <p className="mt-1 text-sm leading-relaxed opacity-90">{notice.body}</p>

            {/* The link only appears when there is actually a profile to open.
                An approved practitioner with no linked slug yet would otherwise
                get a link to /healers/undefined. */}
            {notice.footnote && (
              <p className="mt-3 text-sm leading-relaxed opacity-90">{notice.footnote}</p>
            )}

            {notice.action && (
              <Link
                href={notice.action.href}
                className="mt-4 inline-block rounded-full bg-[#7c3aed] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6d28d9]"
              >
                {notice.action.label}
              </Link>
            )}

            {status === 'approved' && healerSlug && (
              <Link
                href={`/healers/${healerSlug}`}
                className="mt-3 inline-block text-sm font-semibold underline underline-offset-4 hover:text-white"
              >
                View your profile →
              </Link>
            )}
          </div>
        )}

        {!showDashboard && (
          <div className="mt-6">
            <LearningSwitch userId={state.userId} />
          </div>
        )}

        {/* Day 4 and the personal editions go to explorers who have never
            applied (utils/unsubscribe.js → isExplorerForDay4), so the switch
            is shown to them only. */}
        {!isPractitioner && status !== 'rejected' && !healerSlug && !publisherId && (
          <div className="mt-6">
            <EmailPreferencesSwitch />
          </div>
        )}

        {state.userId && (
          <div className="mt-6 empty:hidden">
            <BlockedReviewers userId={state.userId} />
          </div>
        )}

        {!showDashboard && (
          <div className="mt-6">
            <DeleteAccount hasListing={Boolean(healerSlug || publisherId)} />
          </div>
        )}

        {/* No My Library link here. /account is not an /auth route, so the
            floating button is already on this screen, and putting a second one
            in the page repeats the duplication that was stripped out of the
            subject and library navs. */}
        <div className="mt-10" hidden={showDashboard}>
          <button
            type="button"
            onClick={onSignOut}
            disabled={signingOut}
            className="w-full rounded-full px-6 py-3 text-sm font-semibold text-gray-500 transition-colors hover:text-white disabled:opacity-50"
          >
            {signingOut ? 'Signing out…' : 'Sign out'}
          </button>
        </div>
      </div>
    </main>
  );
}
