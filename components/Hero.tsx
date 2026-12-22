import Image from "next/image";
import Link from "next/link";
import { QrCode } from "lucide-react";
import HeroVoiceSample from "@/components/HeroVoiceSample";
import { playStoreUrl } from "@/lib/links";
import { isChristmasOfferActive } from "@/lib/promo";

export default function Hero() {
  const christmasActive = isChristmasOfferActive();

  return (
    <section className="relative overflow-hidden bg-black pt-16 pb-24 md:pt-24 md:pb-32">
      <div className="pointer-events-none absolute top-[-120px] left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#FF5C6C]/15 blur-[140px]" />

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12">
        <div className="flex flex-col items-start space-y-6 lg:col-span-7">
          {christmasActive && (
            <Link
              href="/christmas-2026"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#161618] px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-[#FF5C6C]/50"
            >
              <span className="h-2 w-2 rounded-full bg-[#FF5C6C]" />
              Christmas 2026: 30 days of Strawberry Pro free — no card required →
            </Link>
          )}

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[62px] lg:leading-[1.06]">
            Your Android phone.{" "}
            <span className="text-[#FF5C6C]">A better way to talk to AI.</span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Launch from your power button or hands-free Bluetooth Car Mode and just talk. Start
            instantly in Free Guest Mode with no login — or sign in for 46 natural studio HD voices.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={playStoreUrl({
                source: "strawberry_li",
                medium: "hero_cta",
                campaign: "homepage",
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-105"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
              </svg>
              Get Strawberry Free
            </a>

            <HeroVoiceSample />
          </div>

          <div className="hidden items-center gap-2 text-xs text-zinc-400 md:flex">
            <QrCode className="h-3.5 w-3.5 text-[#FF5C6C]" aria-hidden="true" />
            <span>On desktop?</span>
            <Link
              href="/download"
              className="font-medium text-zinc-200 underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#FF5C6C] hover:decoration-[#FF5C6C]"
            >
              Scan QR on /download
            </Link>
            <span className="text-zinc-600">·</span>
            <Link href="/pro" className="text-zinc-400 transition-colors hover:text-white">
              Explore Pro (€4.99/mo)
            </Link>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-xs text-zinc-400">
            <span>Free Guest Mode (no login)</span>
            <span>46 HD streaming voices</span>
            <span>Bluetooth Car Mode</span>
            <span>Android 8–16</span>
          </div>
        </div>

        <div className="relative flex justify-center lg:col-span-5">
          <div className="relative flex items-center justify-center gap-4">
            <div className="w-[220px] overflow-hidden rounded-[32px] border border-white/15 bg-black shadow-2xl sm:w-[250px]">
              <Image
                src="/screens/home.png"
                alt="Strawberry 2.0 pure black OLED listening screen with live coral voice waveform"
                width={540}
                height={1200}
                sizes="(min-width: 640px) 250px, 220px"
                className="h-auto w-full"
                priority
              />
            </div>
            <div className="mt-10 hidden w-[210px] overflow-hidden rounded-[30px] border border-white/10 bg-black opacity-90 shadow-2xl sm:block">
              <Image
                src="/screens/reply.png"
                alt="Strawberry 2.0 unboxed Markdown reply with copy, read aloud, share, and regenerate actions"
                width={540}
                height={1200}
                sizes="210px"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
