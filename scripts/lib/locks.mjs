// Listings locked "keep minimal" (migration 0053; owner, 18 Nov 2026): the
// owner of the listing asked for changes or removals, so no sprint, restore,
// image fix or ingest may add to it. Read through each script's own get().
// → Map of healer_slug → note. Before 0053 runs there is no table and
// nothing is locked.
export async function lockedListings(get) {
  try {
    const rows = await get('listing_locks?select=healer_slug,note');
    return new Map(rows.map((r) => [r.healer_slug, r.note]));
  } catch (e) {
    if (/PGRST205|42P01/.test(e.message)) return new Map();
    throw e;
  }
}

export const lockedLine = (slug, note) =>
  `${slug} is locked (${note}): an owner request. Nothing is added to it; switch the lock off in Admin → Content first.`;

// Claimed listings (owner, 30 Nov 2026): the owner manages a claimed
// listing or publisher, so sprints add nothing at all to it: no items, no
// profile update, no hub or co-author link. → { healers: Map of slug →
// note, publishers: Map of slug → note }.
export async function claimedListings(get) {
  const rows = await get('user_profiles?select=linked_healer_slug,linked_publisher_id&or=(linked_healer_slug.not.is.null,linked_publisher_id.not.is.null)');
  const healers = new Map(rows.filter((r) => r.linked_healer_slug).map((r) => [r.linked_healer_slug, 'claimed by its owner']));
  const ids = rows.map((r) => r.linked_publisher_id).filter(Boolean);
  const pubs = ids.length ? await get(`publishers?select=slug&id=in.(${ids.join(',')})`) : [];
  return { healers, publishers: new Map(pubs.map((p) => [p.slug, 'claimed by its owner'])) };
}

export const claimedLine = (slug) =>
  `${slug} is claimed: its owner manages it, so a sprint adds nothing to it (owner, 30 Nov 2026). Leave it out of the plan.`;
