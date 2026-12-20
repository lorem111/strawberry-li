import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { playStoreUrl } from "@/lib/links";

export const metadata: Metadata = {
  title: "Download Strawberry for Android",
  description:
    "Install Strawberry 2.0 on Android from Google Play or scan the QR code from desktop. Start talking immediately in Free Guest Mode with zero sign-in required.",
  alternates: { canonical: "/download" },
};

export default function DownloadPage() {
  return (
    <div className="min-h-screen bg-black text-[#FAFAFA]">
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 py-20">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5C6C]">
            Android 8.0+ • Free to Start
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Download Strawberry 2.0
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-zinc-400">
            Install directly from Google Play on your Android phone, or point your phone camera at
            the QR code below.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-center gap-8 rounded-3xl border border-white/10 bg-[#121214] p-8 md:grid-cols-2 md:p-10">
          <div className="flex flex-col items-center justify-center rounded-2xl bg-white p-6">
            <Image
              src="/play-qr.svg"
              alt="Scan QR code to install Strawberry AI Voice Assistant from Google Play"
              width={220}
              height={220}
              priority
            />
            <span className="mt-3 text-xs font-semibold text-zinc-700">
              Scan with your Android camera
            </span>
          </div>

          <div className="flex flex-col space-y-5">
            <h2 className="text-2xl font-bold text-white">Ready in 30 seconds</h2>
            <ol className="space-y-3 text-sm text-zinc-300">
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
                  Optional: sign in with Google in Settings to unlock 46 HD streaming voices, or set
                  Strawberry as your default Android assistant.
                </span>
              </li>
            </ol>

            <div className="pt-2">
              <a
                href={playStoreUrl("download_page")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-[1.02]"
              >
                Open in Google Play
              </a>
            </div>
            <p className="text-xs text-zinc-500">
              Want to bind Strawberry to your power button? Read our{" "}
              <Link href="/replace-google-assistant" className="text-[#FF5C6C] hover:underline">
                30-second Default Assistant guide
              </Link>
              .
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
