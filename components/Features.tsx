import { Car, Image as ImageIcon, Mic, ShieldCheck, Smartphone, Zap } from "lucide-react";

const features = [
  {
    title: "Instant Free Guest Mode",
    description:
      "Open Strawberry and start talking in 2 seconds — no account, no credit card, no setup wall. Sign in with Google anytime for HD streaming voices.",
    icon: Zap,
  },
  {
    title: "Bluetooth Car Mode",
    description:
      "Built for eyes-free driving and earbuds. Pure black OLED interface with zero night glare, continuous hands-free loops, and Bluetooth HFP support.",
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
    title: "Local-First Privacy",
    description:
      "Your chat history stays stored locally on your Android device — never logged on our servers. Delete chats or your account anytime.",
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
            Designed around pure OLED minimalism and sub-second voice turnaround — no clutter, no
            bloated feeds, no fighting your phone while driving or walking.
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
                  <Icon className="h-5 w-5" />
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
