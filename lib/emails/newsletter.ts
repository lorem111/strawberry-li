import { SITE_URL, playStoreUrl } from "@/lib/links";

export function newsletterEmail(): string {
  const playHref = playStoreUrl({
    source: "email",
    medium: "newsletter",
    campaign: "release_updates",
  }).replace(/&/g, "&amp;");

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thanks for subscribing — Strawberry</title>
</head>
<body style="margin: 0; padding: 0; background-color: #000000; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #000000; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px;">
          <tr>
            <td style="background-color: #121214; padding: 36px; border-radius: 16px; border: 1px solid #26262E;">
              <p style="color: #FF5C6C; font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; margin: 0 0 12px 0;">
                Strawberry Release Updates
              </p>
              <h1 style="color: #FAFAFA; font-size: 24px; font-weight: 700; margin: 0 0 16px 0;">
                You&apos;re on the list.
              </h1>
              <p style="color: #A1A1AA; font-size: 15px; line-height: 1.6; margin: 0 0 20px 0;">
                Thanks for subscribing to Strawberry updates. We&apos;ll send occasional notes when we ship:
              </p>
              <ul style="color: #E4E4E7; font-size: 14px; line-height: 1.8; margin: 0 0 24px 0; padding-left: 20px;">
                <li>Android release notes and Car Mode improvements</li>
                <li>New HD streaming voices and hands-free tips</li>
                <li>Strawberry Pro updates and seasonal offers</li>
              </ul>
              <a href="${playHref}"
                 style="display: inline-block; background-color: #FF5C6C; color: #000000; padding: 13px 26px; border-radius: 999px; text-decoration: none; font-weight: 700; font-size: 14px;">
                Get Strawberry on Google Play
              </a>
            </td>
          </tr>
          <tr>
            <td style="padding: 24px; text-align: center;">
              <p style="color: #71717A; font-size: 12px; margin: 0;">
                Strawberry &bull; <a href="${SITE_URL}" style="color: #A1A1AA; text-decoration: none;">strawberry.li</a> &bull; <a href="${SITE_URL}/privacy" style="color: #A1A1AA; text-decoration: none;">Privacy Policy</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}
