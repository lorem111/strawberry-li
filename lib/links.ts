export const SITE_URL = "https://strawberry.li";
export const PLAY_PACKAGE = "com.lorem.strawberry";
export const DISCORD_INVITE_URL = "https://discord.gg/swer96yR8F";

/**
 * Builds a Google Play Store link with Play Install Referrer UTM attribution so
 * Play Console Acquisition reports track installs per page and CTA.
 */
export function playStoreUrl(medium: string, campaign = "v2_launch"): string {
  const referrer = encodeURIComponent(
    `utm_source=strawberry_li&utm_medium=${medium}&utm_campaign=${campaign}`
  );
  return `https://play.google.com/store/apps/details?id=${PLAY_PACKAGE}&referrer=${referrer}`;
}
