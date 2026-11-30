// THE PRICE ON A CARD (owner, 30 Nov 2026, after Asha Carolyn Young's
// "$350 for new comers; $175 to repeat the course.", which the card cut to
// "$350 FOR NEW COMER…"). A price that fits is shown as written; a longer one
// shows its first amount; one with no amount in it is shown as written and
// cut by the badge as before. The item page always shows the full price.
//
// The app's card follows the same rule from 1.0.3. Pure, so tested
// (priceBadge.test.mjs).

// About what the badge holds in its small capitals.
export const BADGE_FITS = 18;

const AMOUNT =
  /(?:(?:US|AU|CA|NZ|C|A|R)?[$£€¥₹]|CHF|Rs\.?)\s?\d[\d,.]*|\d[\d,.]*\s?(?:USD|GBP|EUR|AUD|CAD|NZD|CHF|INR|€|£)(?![A-Za-z])/i;

export function badgePrice(price) {
  const text = String(price || '').trim();
  if (!text) return null;
  if (text.length <= BADGE_FITS) return text;
  const amount = text.match(AMOUNT);
  return amount ? amount[0].replace(/[.,]$/, '') : text;
}
