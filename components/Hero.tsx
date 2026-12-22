import Image from "next/image";
import Link from "next/link";
import HeroVoiceSample from "@/components/HeroVoiceSample";
import { PUBLISHED_ANDROID_VERSION, playStoreUrl } from "@/lib/links";
import { isChristmasOfferActive } from "@/lib/promo";

export default function Hero() {
  const christmasActive = isChristmasOfferActive();

  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] w-full flex-col items-center justify-center overflow-hidden bg-[#050507] py-20 font-sans">
      {/* Ambient Glow */}
      <div className="pointer-events-none absolute top-[-20%] left-1/2 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-[#FF5C6C]/12 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-[-20%] left-1/2 h-[500px] w-[600px] -translate-x-1/2 rounded-full bg-[#991B1B]/15 blur-[120px]" />

      {/* Subtle Grid Overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #737373 1px, transparent 1px), linear-gradient(to bottom, #737373 1px, transparent 1px)",
          backgroundSize: "4rem 4rem",
        }}
      />

      {/* Floating Phone Mockup */}
      <div
        className="pointer-events-none absolute top-1/2 right-[-12%] hidden w-[320px] -translate-y-1/2 opacity-50 sm:block md:w-[360px] lg:right-[3%] lg:w-[400px] lg:opacity-75"
        style={{ perspective: "1000px" }}
      >
        <div
          style={{
            transform: "rotateY(-15deg) rotateX(5deg) rotateZ(2deg)",
            transformStyle: "preserve-3d",
          }}
        >
          <div className="overflow-hidden rounded-[36px] border border-white/15 bg-black shadow-2xl">
            <Image
              src="/screens/home.png"
              alt="Strawberry Voice Assistant on Android"
              width={540}
              height={1200}
              sizes="(min-width: 1024px) 400px, 320px"
              className="h-auto w-full"
              priority
            />
          </div>
        </div>
      </div>

      {/* Centered Editorial Copy */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center space-y-8 px-6 text-center">
        {/* Version / Offer Pill */}
        {christmasActive ? (
          <Link
            href="/christmas-2026"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 text-xs font-medium tracking-wide text-zinc-200 backdrop-blur-md transition-colors hover:border-[#FF5C6C]/50"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF5C6C] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF5C6C]" />
            </span>
            <span>v{PUBLISHED_ANDROID_VERSION} · 1 month Pro free →</span>
          </Link>
        ) : (
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 text-xs font-medium tracking-wide text-zinc-300 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#FF5C6C]" />
            <span>v{PUBLISHED_ANDROID_VERSION} Now Available</span>
          </div>
        )}

        {/* Display Headline */}
        <h1 className="text-5xl font-bold tracking-tighter text-[#FAFAFA] leading-[1.06] md:text-7xl lg:text-8xl">
          Intelligent Voice, <br className="hidden md:block" />
          <span className="bg-gradient-to-r from-[#FF6B6B] via-[#DC2626] to-[#991B1B] bg-clip-text text-transparent">
            Built for Android
          </span>
        </h1>

        {/* Subheadline */}
        <p className="max-w-2xl text-lg leading-relaxed font-light text-zinc-400 md:text-xl">
          The open-source Android assistant that actually does things. Natural streaming voices,
          hands-free car mode, and real device actions — no sign-in required.
        </p>

        {/* CTA Row */}
        <div className="flex w-full flex-col flex-wrap items-center justify-center gap-4 pt-2 sm:w-auto sm:flex-row">
          <a
            href={playStoreUrl({
              source: "strawberry_li",
              medium: "hero_cta",
              campaign: "homepage",
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 rounded-full bg-[#FAFAFA] px-8 py-4 text-sm font-semibold text-[#050507] transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_#FF5C6C]"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
            </svg>
            Get on Google Play
          </a>

          <HeroVoiceSample />
        </div>
      </div>
    </section>
  );
}
