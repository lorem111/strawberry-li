"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Play, Square, Volume2 } from "lucide-react";
import { trackVoicePreviewPlay } from "@/lib/analytics";

const SKYLAR_AUDIO_URL = "/audio/voices/skylar.mp3";

export default function HeroVoiceSample() {
  const [status, setStatus] = useState<"idle" | "loading" | "playing">("idle");
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const stop = useCallback(() => {
    if (audioRef.current) {
      const a = audioRef.current;
      a.onplaying = null;
      a.onended = null;
      a.onerror = null;
      a.pause();
      a.src = "";
      audioRef.current = null;
    }
    setStatus("idle");
  }, []);

  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop]);

  const toggle = useCallback(() => {
    if (status === "playing" || status === "loading") {
      stop();
      return;
    }

    trackVoicePreviewPlay({
      voiceId: "skylar",
      voiceName: "Skylar",
      speed: 1.0,
      surface: "homepage",
    });

    setStatus("loading");

    try {
      const audio = new Audio(SKYLAR_AUDIO_URL);
      audio.preload = "auto";
      audioRef.current = audio;

      audio.onplaying = () => {
        if (audioRef.current !== audio) return;
        setStatus("playing");
      };

      audio.onended = () => {
        if (audioRef.current !== audio) return;
        stop();
      };

      audio.onerror = () => {
        if (audioRef.current !== audio) return;
        stop();
      };

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          if (audioRef.current !== audio) return;
          stop();
        });
      }
    } catch {
      stop();
    }
  }, [status, stop]);

  const active = status === "playing";
  const loading = status === "loading";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={active}
      aria-label={active ? "Stop voice preview" : "Play voice preview"}
      className={`inline-flex items-center gap-2.5 rounded-full border px-7 py-4 text-sm font-medium backdrop-blur-md transition-colors ${
        active || loading
          ? "border-[#FF5C6C] bg-[#FF5C6C]/15 text-white"
          : "border-white/15 bg-white/[0.04] text-zinc-100 hover:border-white/30 hover:bg-white/[0.08]"
      }`}
    >
      <span
        className={`flex h-5 w-5 items-center justify-center rounded-full ${
          active || loading ? "bg-[#FF5C6C] text-black" : "bg-white/10 text-[#FF5C6C]"
        }`}
      >
        {active ? (
          <Square className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
        ) : (
          <Play className="h-2.5 w-2.5 translate-x-0.5 fill-current" aria-hidden="true" />
        )}
      </span>
      <span>{active ? "Playing…" : loading ? "Loading…" : "Hear a voice"}</span>
      {active && (
        <Volume2 className="h-4 w-4 animate-pulse text-[#FF5C6C]" aria-hidden="true" />
      )}
    </button>
  );
}
