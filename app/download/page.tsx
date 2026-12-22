import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { playStoreUrl } from "@/lib/links";
import { createSeo } from "@/lib/seo";

export const metadata = createSeo({
  title: "Download Strawberry for Android",
  description:
    "Install Strawberry 2.0 on Android from Google Play or scan the QR code from desktop. Start talking immediately in Free Guest Mode with zero sign-in required.",
  path: "/download",
});

export default function DownloadPage() {
  return (
    <div className="min-h-screen bg-black text-[#FAFAFA]">
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 py-20">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5C6C]">
            Android 8.0+ &bull; Free to Start
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Download Strawberry 2.0
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-zinc-400">
            Install directly from Google Play on your Android phone, or scan the QR code from your
            desktop screen.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-center gap-8 rounded-3xl border border-white/10 bg-[#121214] p-8 md:grid-cols-2 md:p-10">
          {/* Action & Steps: first on mobile so phone visitors tap Install immediately */}
          <div className="order-1 flex flex-col space-y-5 md:order-2">
            <h2 className="text-2xl font-bold text-white">Ready in 30 seconds</h2>

            <div>
              <a
                href={playStoreUrl({
                  source: "strawberry_li",
                  medium: "download_page",
                  campaign: "download",
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-[1.02]"
              >
                Open in Google Play
              </a>
            </div>

            <ol className="space-y-3 pt-1 text-sm text-zinc-300">
              <li className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF5C6C] text-xs font-bold text-black">
                  1
                </span>
                <span>Install Strawberry from Google Play.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF5C6C] text-xs font-bold text-black">
                  2
                </span>
                <span>
                  Allow microphone access and start speaking immediately in Free Guest Mode — no
                  account needed.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF5C6C] text-xs font-bold text-black">
                  3
                </span>
                <span>
                  Optional: sign in with Google in Settings for 46 HD voices, or upgrade to{" "}
                  <Link href="/pro" className="text-[#FF5C6C] hover:underline">
                    Strawberry Pro
                  </Link>{" "}
                  for 15× HD voice and live web search.
                </span>
              </li>
            </ol>

            <p className="text-xs text-zinc-400">
              Want to bind Strawberry to your power button? Read our{" "}
              <Link href="/replace-google-assistant" className="text-[#FF5C6C] hover:underline">
                30-second Default Assistant guide
              </Link>
              .
            </p>
          </div>

          {/* QR Code: below install button on mobile, left column on desktop */}
          <div className="order-2 flex flex-col items-center justify-center rounded-2xl bg-white p-6 md:order-1">
            <Image
              src="/play-qr.svg"
              alt="Scan QR code to install Strawberry AI Voice Assistant from Google Play"
              width={220}
              height={220}
              sizes="220px"
            />
            <span className="mt-3 text-xs font-semibold text-zinc-700">
              On desktop? Scan with your Android camera
            </span>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
