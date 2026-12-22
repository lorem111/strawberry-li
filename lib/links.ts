export const SITE_URL = "https://strawberry.li";
export const PLAY_PACKAGE = "com.lorem.strawberry";
export const PUBLISHED_ANDROID_VERSION = "2.0.8";
export const DISCORD_INVITE_URL = "https://discord.gg/swer96yR8F";

export interface PlayAttribution {
  source?: string;
  medium: string;
  campaign: string;
  content?: string;
}

/**
 * Builds a Google Play Store link with URL-encoded Play Install Referrer UTM
 * attribution so Play Console Acquisition reports track installs per page and CTA.
 *
 * Accepts either an explicit PlayAttribution object or legacy positional args
 * `(medium, campaign)` for backwards compatibility.
 */
export function playStoreUrl(options: PlayAttribution): string;
export function playStoreUrl(medium: string, campaign?: string): string;
export function playStoreUrl(
  mediumOrOptions: string | PlayAttribution,
  campaign = "website"
): string {
  const opts: PlayAttribution =
    typeof mediumOrOptions === "string"
      ? {
          source: "strawberry_li",
          medium: mediumOrOptions,
          campaign,
        }
      : mediumOrOptions;

  const referrer = new URLSearchParams({
    utm_source: opts.source ?? "strawberry_li",
    utm_medium: opts.medium,
    utm_campaign: opts.campaign,
  });

  if (opts.content) {
    referrer.set("utm_content", opts.content);
  }

  const url = new URL("https://play.google.com/store/apps/details");
  url.searchParams.set("id", PLAY_PACKAGE);
  url.searchParams.set("referrer", referrer.toString());

  return url.toString();
}
