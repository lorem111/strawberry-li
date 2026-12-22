import { Car, Code2, Lock, Mic, Smartphone, Wrench } from "lucide-react";

const features = [
  {
    title: "Voice First",
    description:
      "Fast streaming speech with 46 natural voices and instant playback — start talking with zero sign-in.",
    icon: Mic,
  },
  {
    title: "Device Actions",
    description:
      "Set timers and alarms, start navigation, control music, and open apps directly by voice.",
    icon: Wrench,
  },
  {
    title: "Android Native",
    description:
      "Replace Google Assistant on your power button, home gesture, widget, or quick settings tile.",
    icon: Smartphone,
  },
  {
    title: "Car Mode",
    description:
      "Hands-free Bluetooth audio routing and pure-black OLED contrast built for the road.",
    icon: Car,
  },
  {
    title: "Open Source",
    description:
      "Inspect the code, fork it, or build your own Android voice workflows on GitHub.",
    icon: Code2,
  },
  {
    title: "Privacy First",
    description:
      "Conversations and memories stay stored locally on your phone, with one-tap deletion anytime.",
    icon: Lock,
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-black px-6 py-24 text-[#FAFAFA]">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 max-w-2xl md:mb-20">
          <h2 className="mb-5 text-4xl font-bold tracking-tighter text-[#FAFAFA] md:text-5xl">
            Intelligence, <span className="text-[#FF5C6C]">Unbound.</span>
          </h2>
          <p className="text-lg leading-relaxed text-zinc-400">
            Open-source transparency, fast streaming voice, and deep Android integration without the
            bloat.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group relative rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition-all duration-300 hover:border-[#FF5C6C]/35 hover:bg-white/[0.06]"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-white/[0.06] text-[#FF5C6C] transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mb-3 text-xl font-semibold tracking-tight text-[#FAFAFA]">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-400">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
