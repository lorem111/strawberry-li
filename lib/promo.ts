export const CHRISTMAS_2026_END_ISO = "2027-01-01T00:00:00.000Z";

export const CHRISTMAS_2026_OFFER_COPY =
  "30 days of Strawberry Pro free for eligible new Google signups before Jan 1, 2027 (00:00 UTC). No payment method required. No automatic charge. After your offer ends, keep using Strawberry Free or subscribe through Google Play for €4.99/month.";

export const FOUNDING_USER_OFFER_COPY =
  "Founding early users who joined before v2.0 receive 3 months of Strawberry Pro free — no payment method required and no automatic charge.";

export const CHRISTMAS_2026_NO_CARD_SHORT =
  "No payment method required. No automatic charge.";

/**
 * Returns true while the Christmas 2026 promotional window is active
 * (strictly before 2027-01-01T00:00:00.000Z).
 */
export function isChristmasOfferActive(now: Date = new Date()): boolean {
  return now.getTime() < Date.parse(CHRISTMAS_2026_END_ISO);
}
