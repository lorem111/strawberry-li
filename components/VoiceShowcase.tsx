"use client";

import { useEffect, useState } from "react";
import { Play, Square, Volume2 } from "lucide-react";

interface VoiceSample {
  id: string;
  name: string;
  vibe: string;
  sample: string;
  pitch: number;
}

const VOICES: VoiceSample[] = [
  {
    id: "skylar",
    name: "Skylar",
    vibe: "Warm & conversational — default voice",
    sample: "Timer set for five minutes. Let me know if you want a quick recipe while you wait.",
    pitch: 1.05,
  },
  {
    id: "maya",
    name: "Maya",
    vibe: "Bright & crisp — great for quick answers",
    sample: "Traffic on your usual route looks clear. You should arrive in about fourteen minutes.",
    pitch: 1.12,
  },
  {
    id: "leo",
    name: "Leo",
    vibe: "Calm & grounded — built for long drives",
    sample: "Quantum computers use qubits that explore multiple possibilities at once instead of one by one.",
    pitch: 0.92,
  },
  {
    id: "kyle",
    name: "Kyle",
    vibe: "Clear & energetic — everyday assistant",
    sample: "Good morning! Ready whenever you are — ask a question, snap a photo, or set an alarm.",
    pitch: 0.98,
  },
];

const SPEEDS = [0.75, 1.0, 1.25, 1.5];

export default function VoiceShowcase() {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [speed, setSpeed] = useState<number>(1.0);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const togglePlay = (voice: VoiceSample) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();

    if (playingId === voice.id) {
      setPlayingId(null);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(voice.sample);
    utterance.rate = speed;
    utterance.pitch = voice.pitch;
    utterance.onend = () => setPlayingId(null);
    utterance.onerror = () => setPlayingId(null);
    setPlayingId(voice.id);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <section id="voices" className="border-t border-white/10 bg-black py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5C6C]">
              Voice Quality &amp; Speed Control
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              46 natural voices, tuned to your pace.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Pick from 46 HD streaming voices inside the Android app, preview any voice instantly,
              and dial playback speed from 0.75x to 1.50x — with seamless offline device-voice
              failover whenever signal drops.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#161618] p-1.5">
            <span className="px-2.5 text-xs text-zinc-400">Speed</span>
            {SPEEDS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSpeed(s)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                  speed === s
                    ? "bg-[#FF5C6C] text-black"
                    : "text-zinc-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                {s.toFixed(2).replace(/\.00$/, ".0")}x
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {VOICES.map((v) => {
            const active = playingId === v.id;
            return (
              <div
                key={v.id}
                className={`rounded-2xl border p-5 transition-colors ${
                  active
                    ? "border-[#FF5C6C]/60 bg-[#161618]"
                    : "border-white/10 bg-[#121214] hover:border-white/20"
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <Volume2 className="h-4 w-4 text-[#FF5C6C]" />
                      <h3 className="text-base font-semibold text-white">{v.name}</h3>
                    </div>
                    <p className="mt-1 text-xs text-zinc-400">{v.vibe}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => togglePlay(v)}
                    aria-label={active ? `Stop ${v.name}` : `Preview ${v.name}`}
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform hover:scale-105 ${
                      active ? "bg-[#FF5C6C] text-black" : "bg-white text-black"
                    }`}
                  >
                    {active ? <Square className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 fill-current" />}
                  </button>
                </div>
                <p className="mt-4 text-sm italic text-zinc-300">&ldquo;{v.sample}&rdquo;</p>
              </div>
            );
          })}
        </div>
        <p className="mt-4 text-xs text-zinc-500">
          Browser demo uses your device speech engine; sign in inside Strawberry for Android to unlock all 46 streaming HD voices.
        </p>
      </div>
    </section>
  );
}
