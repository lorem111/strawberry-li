import { playStoreUrl } from "@/lib/links";

export default function CTA() {
  return (
    <section className="w-full bg-gradient-to-r from-[#FF5C6C] via-[#DC2626] to-[#991B1B] px-6 py-16 md:px-12 md:py-20">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row md:gap-4">
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
            Reclaim your voice.
          </h2>
          <p className="mt-1 text-sm font-medium text-white/90 md:text-base">
            Fast, open-source voice intelligence for Android.
          </p>
        </div>
        <a
          href={playStoreUrl({
            source: "strawberry_li",
            medium: "bottom_cta",
            campaign: "website",
          })}
          target="_blank"
          rel="noopener noreferrer"
          className="flex shrink-0 items-center gap-2.5 rounded-full bg-white px-8 py-3.5 text-sm font-bold tracking-wide text-black transition-all hover:bg-white/90 hover:shadow-lg active:scale-95"
        >
          <span>Get on Google Play</span>
        </a>
      </div>
    </section>
  );
}
