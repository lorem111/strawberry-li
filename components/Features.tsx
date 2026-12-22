import { Car, Image as ImageIcon, Mic, ShieldCheck, Smartphone, Zap } from "lucide-react";
import { PRIVACY_DISCLOSURE } from "@/lib/plans";

const features = [
  {
    title: "Instant Free Guest Mode",
    description:
      "Open Strawberry and start talking right away — no account, no credit card, no setup wall. Sign in with Google anytime to try 46 HD streaming voices.",
    icon: Zap,
  },
  {
    title: "Bluetooth Car Mode",
    description:
      "Designed to reduce screen interaction over car Bluetooth and earbuds. Pure black OLED interface helps cut night glare, with continuous hands-free loops and HFP support.",
    icon: Car,
  },
  {
    title: "Replace Your Default Assistant",
    description:
      "Launch Strawberry from your Android power button, home gesture, Home Screen widget, or Quick Settings tile from any app.",
    icon: Smartphone,
  },
  {
    title: "On-Device Voice Actions",
    description:
      "Set timers, create alarms, launch turn-by-turn navigation, control music playback, and open installed apps right from natural speech.",
    icon: Mic,
  },
  {
    title: "Ask About Photos & Rich Replies",
    description:
      "Attach photos for instant visual answers. Every reply formats cleanly with Markdown, copyable code blocks, read-aloud, share, and regenerate.",
    icon: ImageIcon,
  },
  {
    title: "Local Storage & Encrypted Processing",
    description: PRIVACY_DISCLOSURE,
    icon: ShieldCheck,
  },
];

export default function Features() {
  return (
    <section id="features" className="border-t border-white/10 bg-black py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5C6C]">
            Built Natively for Android
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Fast like a utility. Smart like a frontier assistant.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400">
            Designed around pure OLED minimalism and fast streaming voice turnaround — no clutter,
            no bloated feeds, and fewer taps when your hands are busy.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-white/10 bg-[#121214] p-7 transition-colors hover:border-[#FF5C6C]/40"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#1C1C20] text-[#FF5C6C]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
