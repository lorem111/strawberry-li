import Link from "next/link";
import { playStoreUrl } from "@/lib/links";

export default function CTA() {
  return (
    <section className="border-t border-white/10 bg-[#121214] px-6 py-20">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 md:flex-row">
        <div className="max-w-xl text-center md:text-left">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Upgrade your Android voice assistant today.
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            Free to start right away with Guest Mode. Set Strawberry as your default assistant in 30
            seconds.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={playStoreUrl("bottom_cta")}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#FF5C6C] px-7 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-105"
          >
            Install from Google Play
          </a>
          <Link
            href="/download"
            className="rounded-full border border-white/15 bg-black px-6 py-3.5 text-sm font-medium text-white hover:border-white/30"
          >
            QR Code &amp; Setup
          </Link>
        </div>
      </div>
    </section>
  );
}
