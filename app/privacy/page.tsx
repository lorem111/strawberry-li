import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Strawberry: AI Voice Assistant",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <nav className="border-b border-[var(--muted)]/10 px-6 py-4">
        <Link href="/" className="text-[var(--foreground)] font-semibold hover:text-[var(--primary)]">
          ← Back to Home
        </Link>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-[var(--foreground)] mb-2">Privacy Policy</h1>
        <p className="text-[var(--muted)] mb-12">Last updated: December 18, 2026</p>

        <div className="prose prose-invert max-w-none space-y-8 text-[var(--foreground)]/90">
          <section>
            <h2 className="text-2xl font-semibold text-[var(--foreground)] mb-4">Introduction</h2>
            <p className="text-[var(--muted)] leading-relaxed">
              Strawberry: AI Voice Assistant (&quot;Strawberry&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;the app&quot;,
              package <code className="text-[var(--foreground)]">com.lorem.strawberry</code>) is a voice and multimodal
              AI assistant for Android. This Privacy Policy explains what information is processed when you use the app in
              Free Guest Mode or with a signed-in Google account.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[var(--foreground)] mb-4">Information We Collect</h2>

            <h3 className="text-lg font-medium text-[var(--foreground)] mt-6 mb-2">Free Guest Mode (No Sign-In Required)</h3>
            <p className="text-[var(--muted)] leading-relaxed">
              You can use Strawberry immediately without creating an account. In Guest Mode, the app generates a random
              per-install identifier stored locally on your device and sends it over HTTPS to our backend service solely
              to provision free-tier AI access and apply anti-abuse rate limiting. No email address, name, or personal
              identity is collected in Guest Mode, and speech output uses your device&apos;s built-in text-to-speech.
            </p>

            <h3 className="text-lg font-medium text-[var(--foreground)] mt-6 mb-2">Optional Google Sign-In</h3>
            <p className="text-[var(--muted)] leading-relaxed">
              If you choose to sign in with Google to unlock additional features, voices, and models,
              we receive your basic Google profile information:
            </p>
            <ul className="list-disc list-inside text-[var(--muted)] space-y-2 mt-2">
              <li>Email address</li>
              <li>Display name</li>
              <li>Profile picture URL</li>
            </ul>
            <p className="text-[var(--muted)] leading-relaxed mt-2">
              This information is used solely to authenticate your account, provision per-user access credentials,
              and enforce fair-use quotas.
            </p>

            <h3 className="text-lg font-medium text-[var(--foreground)] mt-6 mb-2">Voice, Text &amp; Photo Inputs</h3>
            <p className="text-[var(--muted)] leading-relaxed">
              Speech recognition runs through Android&apos;s system speech services. Your text prompts (and any photos
              you explicitly attach) are sent over encrypted HTTPS connections to third-party AI and speech providers
              to generate responses. We do not store or log your conversation content on our servers.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[var(--foreground)] mb-4">Third-Party Services</h2>
            <ul className="list-disc list-inside text-[var(--muted)] space-y-2 mt-2">
              <li>
                <strong className="text-[var(--foreground)]">Google Sign-In &amp; Android Speech Services:</strong>{" "}
                Optional authentication, speech-to-text, and on-device text-to-speech ({" "}
                <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-[var(--primary)] hover:underline">
                  Google Privacy Policy
                </a>
                ).
              </li>
              <li>
                <strong className="text-[var(--foreground)]">AI Model Providers:</strong> Process your text and photo
                prompts over HTTPS to generate replies.
              </li>
              <li>
                <strong className="text-[var(--foreground)]">Streaming Voice Providers:</strong> Optional natural voice
                synthesis when signed in, using short-lived access tokens.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[var(--foreground)] mb-4">Data Storage &amp; Security</h2>
            <p className="text-[var(--muted)] leading-relaxed">
              Access credentials are stored locally in encrypted Android Keystore storage. Conversation threads and
              attached images are stored locally on your device and can be deleted at any time inside the app or by
              clearing app data. All network traffic uses HTTPS/TLS.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[var(--foreground)] mb-4">Usage Metrics</h2>
            <p className="text-[var(--muted)] leading-relaxed">
              For signed-in accounts, we record limited non-content usage counters solely to prevent abuse and manage
              fair-use quotas. Prompt text and conversation contents are never logged.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[var(--foreground)] mb-4">Account &amp; Data Deletion</h2>
            <p className="text-[var(--muted)] leading-relaxed">
              You can delete local conversations inside the app at any time or sign out in Settings. To delete your
              signed-in account and server-side records, open{" "}
              <strong className="text-[var(--foreground)]">Settings → Delete Account</strong> inside the app or email{" "}
              <a href="mailto:kartnerhans@gmail.com" className="text-[var(--primary)] hover:underline">
                kartnerhans@gmail.com
              </a>{" "}
              from your Google account email with subject &quot;Delete Strawberry Account&quot;.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[var(--foreground)] mb-4">Permissions</h2>
            <ul className="list-disc list-inside text-[var(--muted)] space-y-2">
              <li><strong className="text-[var(--foreground)]">Microphone (RECORD_AUDIO):</strong> Capture voice input when you speak.</li>
              <li><strong className="text-[var(--foreground)]">Internet &amp; Network State:</strong> Connect to AI/speech providers and detect offline status.</li>
              <li><strong className="text-[var(--foreground)]">Bluetooth (Car Mode):</strong> Optional hands-free audio routing over car Bluetooth.</li>
              <li><strong className="text-[var(--foreground)]">Foreground Service &amp; Notifications:</strong> Keep active hands-free voice sessions running reliably.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[var(--foreground)] mb-4">Children&apos;s Privacy</h2>
            <p className="text-[var(--muted)] leading-relaxed">
              Strawberry is not directed at children under 13 and we do not knowingly collect personal information from children.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[var(--foreground)] mb-4">Contact Us</h2>
            <p className="text-[var(--muted)] leading-relaxed">
              Questions or privacy requests? Email{" "}
              <a href="mailto:kartnerhans@gmail.com" className="text-[var(--primary)] hover:underline">
                kartnerhans@gmail.com
              </a>.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
