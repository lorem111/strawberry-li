import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PRIVACY_DISCLOSURE } from "@/lib/plans";
import { createSeo } from "@/lib/seo";

export const metadata = createSeo({
  title: "Privacy Policy",
  description:
    "How Strawberry: AI Voice Assistant handles local on-device chat history, encrypted AI and voice processing, Google Sign-In, subscriptions, and website updates.",
  path: "/privacy",
});

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-black text-[#FAFAFA]">
      <Navbar />

      <main className="mx-auto max-w-3xl px-6 py-16">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5C6C]">Privacy</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-white">Privacy Policy</h1>
        <p className="mt-2 text-sm text-zinc-400">Last updated: December 22, 2026</p>

        <div className="mt-8 rounded-2xl border border-[#FF5C6C]/30 bg-[#121214] p-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5C6C]">
            At a Glance
          </p>
          <p className="mt-2 text-sm leading-relaxed text-zinc-200">{PRIVACY_DISCLOSURE}</p>
        </div>

        <div className="mt-10 space-y-10 text-sm leading-relaxed text-zinc-300">
          <section>
            <h2 className="mb-3 text-2xl font-semibold text-white">1. Introduction</h2>
            <p className="text-zinc-400">
              Strawberry: AI Voice Assistant (&quot;Strawberry&quot;, &quot;we&quot;, &quot;our&quot;,
              or &quot;the app&quot;, Android package{" "}
              <code className="rounded bg-zinc-900 px-1.5 py-0.5 text-zinc-200">
                com.lorem.strawberry
              </code>
              ) is a voice and multimodal AI assistant for Android, accompanied by our website at{" "}
              <code className="rounded bg-zinc-900 px-1.5 py-0.5 text-zinc-200">
                strawberry.li
              </code>
              . This policy explains what stays on your device, what is sent over encrypted
              connections for processing, and how you can delete your data.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-white">
              2. Local Storage vs. Cloud Processing
            </h2>
            <p className="text-zinc-400">
              We separate where your personal history is stored from where AI responses are
              generated:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-zinc-400">
              <li>
                <strong className="text-white">Stored locally on your Android device:</strong> Your
                conversation threads, attached photos, and Personal Memory entries stay stored
                locally on your phone. You can delete individual items, clear all history, or clear
                app data at any time.
              </li>
              <li>
                <strong className="text-white">Processed over encrypted HTTPS/TLS connections:</strong>{" "}
                When you ask an AI question, attach a photo to a prompt, trigger a Strawberry Pro
                live web search, or play an HD streaming voice, the content required to fulfill that
                request is transmitted securely to our backend and AI/voice processing partners to
                generate the response. We do not log your conversation content on our servers and we
                do not use your chats for ad targeting.
              </li>
              <li>
                <strong className="text-white">On-device fast-path actions:</strong> Supported
                device commands such as timers, alarms, media playback controls, navigation
                hand-offs, and app launches run locally on Android.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-white">3. Information We Collect</h2>

            <h3 className="mt-5 mb-2 text-base font-semibold text-white">
              Free Guest Mode (No Sign-In Required)
            </h3>
            <p className="text-zinc-400">
              In Guest Mode, the app generates a random per-install identifier stored locally on
              your device and sends it over HTTPS to our backend solely to provision free-tier AI
              access and apply anti-abuse rate limiting. No email address, name, or personal
              identity is collected in Guest Mode, and speech output uses your device&apos;s
              built-in text-to-speech engine.
            </p>

            <h3 className="mt-5 mb-2 text-base font-semibold text-white">
              Optional Google Sign-In
            </h3>
            <p className="text-zinc-400">
              If you sign in with Google to access 46 HD streaming voices or Strawberry Pro, we
              receive your basic Google profile details (email address, display name, and profile
              picture URL) solely to authenticate your account, provision per-user credentials,
              verify promotional eligibility, and manage usage quotas.
            </p>

            <h3 className="mt-5 mb-2 text-base font-semibold text-white">
              Strawberry Pro Subscriptions &amp; Promotional Offers
            </h3>
            <p className="text-zinc-400">
              Strawberry Pro purchases are processed through Google Play Billing. We store only
              subscription entitlement status, purchase tokens/identifiers, and promotional offer
              eligibility records (such as Christmas 2026 or founding early-user eligibility) needed
              to grant and maintain access. We never receive or store your full payment card number.
            </p>

            <h3 className="mt-5 mb-2 text-base font-semibold text-white">
              Website Analytics &amp; Release Updates Newsletter
            </h3>
            <p className="text-zinc-400">
              On <code className="rounded bg-zinc-900 px-1.5 py-0.5 text-zinc-200">strawberry.li</code>
              , we use Google Analytics to understand aggregate site traffic and installation
              referrals. If you voluntarily enter your email in our footer Release Updates form, we
              store your email address with our email delivery provider solely to send product
              updates and release notes. You can unsubscribe at any time via the unsubscribe link in
              any email or by contacting{" "}
              <a href="mailto:hello@strawberry.li" className="text-[#FF5C6C] hover:underline">
                hello@strawberry.li
              </a>
              . Signing into the Android app does not automatically subscribe you to marketing
              emails.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-white">4. Third-Party Processors</h2>
            <ul className="list-disc space-y-2 pl-5 text-zinc-400">
              <li>
                <strong className="text-white">
                  Google Sign-In, Google Play Billing &amp; Android Speech Services:
                </strong>{" "}
                Optional authentication, subscription billing, speech-to-text, and on-device
                text-to-speech (
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FF5C6C] hover:underline"
                >
                  Google Privacy Policy
                </a>
                ).
              </li>
              <li>
                <strong className="text-white">AI &amp; Web Search Processors:</strong> Process text
                prompts, explicitly attached photos, and Pro live web search queries over encrypted
                HTTPS connections to return answers.
              </li>
              <li>
                <strong className="text-white">Streaming Voice Synthesis Processors:</strong>{" "}
                Generate HD spoken audio when signed in using short-lived access tokens.
              </li>
              <li>
                <strong className="text-white">Email Delivery Processor:</strong> Stores email
                addresses submitted via our website newsletter form to deliver release updates.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-white">
              5. Security, Usage Quotas &amp; Retention
            </h2>
            <p className="text-zinc-400">
              Access credentials are stored locally in encrypted Android Keystore storage, and all
              network traffic uses HTTPS/TLS. For signed-in accounts, we record non-content usage
              counters solely to enforce fair-use allowances and prevent abuse. Prompt text,
              conversation history, and Personal Memory entries are not logged on our servers.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-white">
              6. Account &amp; Data Deletion
            </h2>
            <p className="text-zinc-400">
              You can delete local conversations and memories inside the app at any time, or sign
              out in Settings. To delete your signed-in account and server-side account records,
              open <strong className="text-white">Settings → Delete Account</strong> inside the app
              or email{" "}
              <a href="mailto:hello@strawberry.li" className="text-[#FF5C6C] hover:underline">
                hello@strawberry.li
              </a>{" "}
              from your Google account email with the subject &quot;Delete Strawberry Account&quot;.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-white">7. Android Permissions</h2>
            <ul className="list-disc space-y-2 pl-5 text-zinc-400">
              <li>
                <strong className="text-white">Microphone (RECORD_AUDIO):</strong> Capture voice
                input only when you actively trigger Strawberry.
              </li>
              <li>
                <strong className="text-white">Internet &amp; Network State:</strong> Connect over
                HTTPS for AI, live search, and HD voice synthesis, and detect offline status for
                local fallback.
              </li>
              <li>
                <strong className="text-white">Bluetooth (Car Mode):</strong> Optional hands-free
                audio routing over car Bluetooth or earbuds.
              </li>
              <li>
                <strong className="text-white">Foreground Service &amp; Notifications:</strong> Keep
                active hands-free voice sessions running reliably.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-white">8. Children&apos;s Privacy</h2>
            <p className="text-zinc-400">
              Strawberry is not directed at children under 13 and we do not knowingly collect
              personal information from children.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-white">9. Contact Us</h2>
            <p className="text-zinc-400">
              Questions or privacy requests? Email{" "}
              <a href="mailto:hello@strawberry.li" className="text-[#FF5C6C] hover:underline">
                hello@strawberry.li
              </a>
              .
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
