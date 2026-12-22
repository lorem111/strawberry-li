import { SITE_URL, playStoreUrl } from "@/lib/links";

export function welcomeEmail(name?: string): string {
  const greeting = name ? `Hi ${name}` : "Hi there";
  const playHref = playStoreUrl({
    source: "email",
    medium: "welcome",
    campaign: "onboarding",
  }).replace(/&/g, "&amp;");

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to Strawberry</title>
</head>
<body style="margin: 0; padding: 0; background-color: #000000; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #000000; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px;">
          <tr>
            <td style="background-color: #121214; padding: 36px; border-radius: 16px; border: 1px solid #26262E;">
              <p style="color: #FF5C6C; font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; margin: 0 0 12px 0;">
                Strawberry for Android
              </p>
              <h1 style="color: #FAFAFA; font-size: 26px; font-weight: 700; margin: 0 0 16px 0;">
                ${greeting}, welcome to Strawberry.
              </h1>
              <p style="color: #A1A1AA; font-size: 15px; line-height: 1.6; margin: 0 0 18px 0;">
                Your hands-free Android voice assistant is ready whenever you are. Here are three quick things to try first:
              </p>
              <ul style="color: #E4E4E7; font-size: 14px; line-height: 1.8; margin: 0 0 24px 0; padding-left: 20px;">
                <li>Say &ldquo;Set a timer for five minutes.&rdquo;</li>
                <li>Attach a photo and ask a follow-up question by voice.</li>
                <li>Sign in anytime to explore 46 natural HD voices, or set Strawberry as your Android default assistant.</li>
              </ul>
              <a href="${playHref}"
                 style="display: inline-block; background-color: #FF5C6C; color: #000000; padding: 13px 26px; border-radius: 999px; text-decoration: none; font-weight: 700; font-size: 14px;">
                Get Strawberry on Google Play
              </a>
              <p style="color: #71717A; font-size: 13px; line-height: 1.5; margin: 18px 0 0 0;">
                Start free in Guest Mode &mdash; no account required.
              </p>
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
