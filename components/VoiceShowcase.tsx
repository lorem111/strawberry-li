"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Check,
  Copy,
  Play,
  Sparkles,
  Square,
  Volume2,
} from "lucide-react";
import {
  FLAGSHIP_VOICES,
  TOTAL_STUDIO_VOICES,
  VOICE_BY_ID,
  VOICE_FILTERS,
  VOICE_SPEEDS,
  formatSpeed,
  matchStudioVoice,
  type MatcherAccent,
  type MatcherAnswers,
  type MatcherUseCase,
  type MatcherVibe,
  type StudioVoice,
  type VoiceFilter,
} from "@/lib/voices";
import { SITE_URL, playStoreUrl } from "@/lib/links";
import { trackVoicePreviewPlay, trackVoiceShareCopy } from "@/lib/analytics";

const WAVE_BAR_HEIGHTS = [32, 64, 48, 88, 60, 100, 52, 84, 44, 72, 38, 56];

interface PlaybackState {
  playingId: string | null;
  loadingId: string | null;
  progress: number;
  isFallback: boolean;
  notice: string | null;
  togglePlay: (
    voice: StudioVoice,
    surface?: "homepage" | "voices_matcher" | "voices_catalog"
  ) => void;
  stop: () => void;
}

function useStudioAudioPlayer(speed: number): PlaybackState {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [progress, setProgress] = useState<number>(0);
  const [isFallback, setIsFallback] = useState<boolean>(false);
  const [notice, setNotice] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const fallbackTimerRef = useRef<number | null>(null);
  const sessionRef = useRef<number>(0);
  const speedRef = useRef<number>(speed);

  const cleanupPlayback = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (fallbackTimerRef.current !== null) {
      window.clearInterval(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (audioRef.current) {
      const a = audioRef.current;
      a.onended = null;
      a.onerror = null;
      a.onplaying = null;
      a.ontimeupdate = null;
      a.pause();
      a.src = "";
      audioRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const stop = useCallback(() => {
    sessionRef.current += 1;
    cleanupPlayback();
    setPlayingId(null);
    setLoadingId(null);
    setProgress(0);
    setIsFallback(false);
  }, [cleanupPlayback]);

  // Update playbackRate live whenever speed pills change
  useEffect(() => {
    speedRef.current = speed;
    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
  }, [speed]);

  useEffect(() => {
    return () => {
      cleanupPlayback();
    };
  }, [cleanupPlayback]);

  const startSpeechFallback = useCallback(
    (voice: StudioVoice, sessionId: number) => {
      if (sessionRef.current !== sessionId) return;
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        setPlayingId(null);
        setLoadingId(null);
        setProgress(0);
        setNotice(
          "Audio preview is unavailable in this browser — hear all 46 studio HD voices inside Strawberry for Android."
        );
        return;
      }

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(voice.sample);
      utterance.rate = speedRef.current;
      utterance.pitch = voice.fallbackPitch;

      const estimatedMs = Math.max(
        2200,
        (voice.sample.length * 60) / Math.max(0.75, speedRef.current)
      );
      const startedAt = Date.now();

      utterance.onstart = () => {
        if (sessionRef.current !== sessionId) return;
        setLoadingId(null);
        setPlayingId(voice.id);
        setIsFallback(true);
        setNotice(
          "Playing instant browser voice preview — studio HD clip is syncing."
        );
        fallbackTimerRef.current = window.setInterval(() => {
          if (sessionRef.current !== sessionId) return;
          const pct = Math.min(0.96, (Date.now() - startedAt) / estimatedMs);
          setProgress(pct);
        }, 80);
      };

      utterance.onend = () => {
        if (sessionRef.current !== sessionId) return;
        if (fallbackTimerRef.current !== null) {
          window.clearInterval(fallbackTimerRef.current);
          fallbackTimerRef.current = null;
        }
        setPlayingId(null);
        setLoadingId(null);
        setProgress(0);
        setIsFallback(false);
      };

      utterance.onerror = () => {
        if (sessionRef.current !== sessionId) return;
        if (fallbackTimerRef.current !== null) {
          window.clearInterval(fallbackTimerRef.current);
          fallbackTimerRef.current = null;
        }
        setPlayingId(null);
        setLoadingId(null);
        setProgress(0);
        setIsFallback(false);
        setNotice(
          "Preview could not start on this device — try Strawberry on Android to hear all 46 studio HD voices."
        );
      };

      setLoadingId(null);
      setPlayingId(voice.id);
      setIsFallback(true);
      window.speechSynthesis.speak(utterance);
    },
    []
  );

  const togglePlay = useCallback(
    (
      voice: StudioVoice,
      surface: "homepage" | "voices_matcher" | "voices_catalog" = "homepage"
    ) => {
      if (playingId === voice.id || loadingId === voice.id) {
        stop();
        return;
      }

      trackVoicePreviewPlay({
        voiceId: voice.id,
        voiceName: voice.name,
        speed: speedRef.current,
        surface,
      });

      const sessionId = sessionRef.current + 1;
      sessionRef.current = sessionId;
      cleanupPlayback();
      setNotice(null);
      setIsFallback(false);
      setProgress(0);
      setLoadingId(voice.id);

      try {
        const audio = new Audio(voice.audioUrl);
        audio.preload = "auto";
        audio.playbackRate = speedRef.current;
        audioRef.current = audio;

        const syncProgress = () => {
          if (sessionRef.current !== sessionId || !audioRef.current) return;
          const dur = audioRef.current.duration;
          if (Number.isFinite(dur) && dur > 0) {
            setProgress(Math.min(1, audioRef.current.currentTime / dur));
          }
          if (!audioRef.current.paused && !audioRef.current.ended) {
            rafRef.current = requestAnimationFrame(syncProgress);
          }
        };

        audio.onplaying = () => {
          if (sessionRef.current !== sessionId) return;
          audio.playbackRate = speedRef.current;
          setLoadingId(null);
          setPlayingId(voice.id);
          rafRef.current = requestAnimationFrame(syncProgress);
        };

        audio.ontimeupdate = () => {
          if (sessionRef.current !== sessionId) return;
          const dur = audio.duration;
          if (Number.isFinite(dur) && dur > 0) {
            setProgress(Math.min(1, audio.currentTime / dur));
          }
        };

        audio.onended = () => {
          if (sessionRef.current !== sessionId) return;
          cleanupPlayback();
          setPlayingId(null);
          setLoadingId(null);
          setProgress(0);
        };

        audio.onerror = () => {
          if (sessionRef.current !== sessionId) return;
          cleanupPlayback();
          startSpeechFallback(voice, sessionId);
        };

        const playPromise = audio.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            if (sessionRef.current !== sessionId) return;
            cleanupPlayback();
            startSpeechFallback(voice, sessionId);
          });
        }
      } catch {
        cleanupPlayback();
        startSpeechFallback(voice, sessionId);
      }
    },
    [cleanupPlayback, loadingId, playingId, startSpeechFallback, stop]
  );

  return {
    playingId,
    loadingId,
    progress,
    isFallback,
    notice,
    togglePlay,
    stop,
  };
}

function WaveformBars({
  active,
  loading,
  progress,
}: {
  active: boolean;
  loading: boolean;
  progress: number;
}) {
  return (
    <div className="mt-4 space-y-2">
      <div
        className="flex h-7 items-end gap-1"
        aria-hidden="true"
      >
        {WAVE_BAR_HEIGHTS.map((height, idx) => {
          const barThreshold = idx / WAVE_BAR_HEIGHTS.length;
          const filled = active && progress >= barThreshold;
          const animatedHeight = active
            ? `${Math.max(24, Math.round(height * (0.65 + 0.35 * Math.sin(progress * 28 + idx))))}%`
            : loading
              ? "35%"
              : `${Math.round(height * 0.45)}%`;

          return (
            <span
              key={idx}
              style={{
                height: animatedHeight,
                animationDelay: `${idx * 70}ms`,
              }}
              className={`w-1.5 rounded-full transition-all duration-150 ${
                active
                  ? filled
                    ? "bg-[#FF5C6C] animate-pulse"
                    : "bg-[#FF5C6C]/45 animate-pulse"
                  : loading
                    ? "bg-[#FF5C6C]/50 animate-pulse"
                    : "bg-white/15"
              }`}
            />
          );
        })}
      </div>
      <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-[#FF5C6C] transition-[width] duration-100"
          style={{ width: `${active ? Math.max(4, Math.round(progress * 100)) : 0}%` }}
        />
      </div>
    </div>
  );
}

function SpeedControl({
  speed,
  onChange,
}: {
  speed: number;
  onChange: (nextSpeed: number) => void;
}) {
  return (
    <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#161618] p-1.5">
      <span className="px-2.5 text-xs font-medium text-zinc-400">Speed</span>
      {VOICE_SPEEDS.map((s) => (
        <button
          key={s}
          type="button"
          onClick={() => onChange(s)}
          aria-pressed={speed === s}
          className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
            speed === s
              ? "bg-[#FF5C6C] text-black"
              : "text-zinc-300 hover:bg-white/5 hover:text-white"
          }`}
        >
          {formatSpeed(s)}
        </button>
      ))}
    </div>
  );
}

export default function VoiceShowcase() {
  const [speed, setSpeed] = useState<number>(1.0);
  const player = useStudioAudioPlayer(speed);

  return (
    <section
      id="voices"
      className="border-t border-white/10 bg-black py-24 px-6"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5C6C]">
              Studio HD Voices &amp; Live Speed Control
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {TOTAL_STUDIO_VOICES} natural voices, tuned to your pace.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Preview 6 of Strawberry&apos;s flagship studio HD voices right
              here, dial playback speed live from 0.75x to 1.5x, and unlock all{" "}
              {TOTAL_STUDIO_VOICES} voices on Android with seamless offline
              device-voice failover.
            </p>
          </div>

          <SpeedControl speed={speed} onChange={setSpeed} />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FLAGSHIP_VOICES.map((v) => {
            const active = player.playingId === v.id;
            const loading = player.loadingId === v.id;
            return (
              <div
                key={v.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
                  active
                    ? "border-[#FF5C6C]/70 bg-[#161618]"
                    : "border-white/10 bg-[#121214] hover:border-white/20"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Volume2 className="h-4 w-4 shrink-0 text-[#FF5C6C]" />
                        <h3 className="text-base font-semibold text-white">
                          {v.name}
                        </h3>
                        <span className="rounded-full border border-white/10 bg-black px-2 py-0.5 text-[11px] font-medium text-zinc-300">
                          {v.accent}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-[#FF5C6C]">
                        {v.tag}
                      </p>
                      <p className="mt-1 text-xs text-zinc-400">{v.vibe}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => player.togglePlay(v)}
                      aria-label={
                        active ? `Stop ${v.name}` : `Play ${v.name} voice preview`
                      }
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform hover:scale-105 ${
                        active || loading
                          ? "bg-[#FF5C6C] text-black"
                          : "bg-white text-black"
                      }`}
                    >
                      {active ? (
                        <Square className="h-4 w-4 fill-current" />
                      ) : (
                        <Play className="h-4 w-4 translate-x-0.5 fill-current" />
                      )}
                    </button>
                  </div>

                  <p className="mt-4 text-sm italic leading-relaxed text-zinc-300">
                    &ldquo;{v.sample}&rdquo;
                  </p>
                </div>

                <WaveformBars
                  active={active}
                  loading={loading}
                  progress={active ? player.progress : 0}
                />
              </div>
            );
          })}
        </div>

        {player.notice && (
          <p className="mt-4 text-xs text-zinc-400" role="status">
            {player.notice}
          </p>
        )}

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#FF5C6C]/30 bg-[#121214] p-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-white">
              Not sure which voice fits your commute or daily workflow?
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Filter by accent or vibe, compare speed live, and get matched in
              three quick taps.
            </p>
          </div>
          <Link
            href="/voices"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#FF5C6C] px-5 py-2.5 text-sm font-semibold text-black transition-transform hover:scale-[1.02]"
          >
            Explore all voices &amp; take the 15-second voice matcher
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

const USE_CASE_OPTIONS: { id: MatcherUseCase; label: string; hint: string }[] = [
  { id: "driving", label: "Driving & Commutes", hint: "Car Mode & navigation" },
  { id: "tasks", label: "Quick Tasks", hint: "Timers, alarms & answers" },
  { id: "deep_dives", label: "Deep Dives", hint: "Learning & brainstorming" },
];

const VIBE_OPTIONS: { id: MatcherVibe; label: string; hint: string }[] = [
  { id: "warm", label: "Warm", hint: "Natural & human" },
  { id: "crisp", label: "Crisp", hint: "Sharp & focused" },
  { id: "relaxed", label: "Relaxed", hint: "Easygoing & calm" },
];

const ACCENT_OPTIONS: { id: MatcherAccent; label: string }[] = [
  { id: "any", label: "Any Accent" },
  { id: "american", label: "American" },
  { id: "british", label: "British" },
  { id: "australian", label: "Australian" },
];

export function VoiceExplorer() {
  const searchParams = useSearchParams();
  const sharedPickParam = searchParams.get("pick");
  const sharedPickVoice = sharedPickParam
    ? VOICE_BY_ID.get(sharedPickParam.toLowerCase()) ?? null
    : null;

  const [filter, setFilter] = useState<VoiceFilter>("All");
  const [speed, setSpeed] = useState<number>(1.0);
  const [answers, setAnswers] = useState<MatcherAnswers>({
    useCase: "driving",
    vibe: "warm",
    accent: "any",
  });
  const [matcherTouched, setMatcherTouched] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const player = useStudioAudioPlayer(speed);

  const matchResult = useMemo(() => matchStudioVoice(answers), [answers]);

  // Show the shared ?pick=<id> voice in the hero card until the visitor edits the matcher
  const featuredVoice =
    !matcherTouched && sharedPickVoice ? sharedPickVoice : matchResult.voice;
  const featuredReason =
    !matcherTouched && sharedPickVoice
      ? `Someone shared ${sharedPickVoice.name} with you — ${sharedPickVoice.bestFor.toLowerCase()}.`
      : matchResult.reason;

  const filteredVoices = useMemo(() => {
    if (filter === "All") return FLAGSHIP_VOICES;
    return FLAGSHIP_VOICES.filter((v) => v.filters.includes(filter));
  }, [filter]);

  const copyShareLink = async (voiceId: string) => {
    const shareUrl = `${SITE_URL}/voices?pick=${encodeURIComponent(voiceId)}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const input = document.createElement("input");
        input.value = shareUrl;
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      setCopiedId(voiceId);
      trackVoiceShareCopy(voiceId);
      window.setTimeout(() => {
        setCopiedId((current) => (current === voiceId ? null : current));
      }, 2200);
    } catch {
      setCopiedId(null);
    }
  };

  const updateAnswer = <K extends keyof MatcherAnswers>(
    key: K,
    value: MatcherAnswers[K]
  ) => {
    setMatcherTouched(true);
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const featuredActive = player.playingId === featuredVoice.id;
  const featuredLoading = player.loadingId === featuredVoice.id;

  return (
    <div className="space-y-16">
      {/* Interactive 15-Second Voice Matcher */}
      <section
        id="voice-matcher"
        aria-labelledby="matcher-heading"
        className="rounded-3xl border border-white/10 bg-[#121214] p-6 sm:p-8"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FF5C6C]/30 bg-[#FF5C6C]/10 px-3 py-1 text-xs font-semibold text-[#FF5C6C]">
              <Sparkles className="h-3.5 w-3.5" />
              15-Second Voice Matcher
            </div>
            <h2
              id="matcher-heading"
              className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Find your #1 Strawberry AI voice
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Tap three quick preferences — we&apos;ll pair you with the voice
              that fits how you actually talk.
            </p>
          </div>
          <SpeedControl speed={speed} onChange={setSpeed} />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* 3 Questions */}
          <div className="space-y-6 lg:col-span-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                1. How do you use voice AI most?
              </p>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {USE_CASE_OPTIONS.map((opt) => {
                  const selected = answers.useCase === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => updateAnswer("useCase", opt.id)}
                      aria-pressed={selected}
                      className={`rounded-2xl border p-3.5 text-left transition-colors ${
                        selected
                          ? "border-[#FF5C6C] bg-[#FF5C6C]/15 text-white"
                          : "border-white/10 bg-black text-zinc-300 hover:border-white/25"
                      }`}
                    >
                      <span className="block text-sm font-semibold">
                        {opt.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-zinc-400">
                        {opt.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                2. Preferred vibe?
              </p>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {VIBE_OPTIONS.map((opt) => {
                  const selected = answers.vibe === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => updateAnswer("vibe", opt.id)}
                      aria-pressed={selected}
                      className={`rounded-2xl border p-3.5 text-left transition-colors ${
                        selected
                          ? "border-[#FF5C6C] bg-[#FF5C6C]/15 text-white"
                          : "border-white/10 bg-black text-zinc-300 hover:border-white/25"
                      }`}
                    >
                      <span className="block text-sm font-semibold">
                        {opt.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-zinc-400">
                        {opt.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                3. Accent preference?
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {ACCENT_OPTIONS.map((opt) => {
                  const selected = answers.accent === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => updateAnswer("accent", opt.id)}
                      aria-pressed={selected}
                      className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                        selected
                          ? "border-[#FF5C6C] bg-[#FF5C6C] text-black"
                          : "border-white/10 bg-black text-zinc-300 hover:border-white/25 hover:text-white"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Recommended Result Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#FF5C6C]/45 bg-black p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-[#FF5C6C]/15 px-3 py-1 text-xs font-semibold text-[#FF5C6C]">
                  {!matcherTouched && sharedPickVoice
                    ? "Shared Voice Pick"
                    : "Your #1 Match"}
                </span>
                <span className="text-xs text-zinc-400">
                  {featuredVoice.accent} • {featuredVoice.tag}
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-white">
                    {featuredVoice.name}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400">
                    {featuredVoice.vibe}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => player.togglePlay(featuredVoice, "voices_matcher")}
                  aria-label={
                    featuredActive
                      ? `Stop ${featuredVoice.name}`
                      : `Play ${featuredVoice.name} preview`
                  }
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#FF5C6C] text-black transition-transform hover:scale-105"
                >
                  {featuredActive ? (
                    <Square className="h-5 w-5 fill-current" />
                  ) : (
                    <Play className="h-5 w-5 translate-x-0.5 fill-current" />
                  )}
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                {featuredReason}
              </p>

              <p className="mt-3 rounded-xl border border-white/10 bg-[#121214] p-3.5 text-sm italic text-zinc-300">
                &ldquo;{featuredVoice.sample}&rdquo;
              </p>

              <WaveformBars
                active={featuredActive}
                loading={featuredLoading}
                progress={featuredActive ? player.progress : 0}
              />
            </div>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={playStoreUrl("voice_matcher")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.02]"
              >
                Use {featuredVoice.name} on Android
              </a>
              <button
                type="button"
                onClick={() => copyShareLink(featuredVoice.id)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-[#161618] px-4 py-3 text-xs font-semibold text-white transition-colors hover:border-white/30"
              >
                {copiedId === featuredVoice.id ? (
                  <>
                    <Check className="h-4 w-4 text-[#FF5C6C]" />
                    Copied link
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-zinc-300" />
                    Copy share link
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Full Flagship Voice Catalog */}
      <section aria-labelledby="catalog-heading">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5C6C]">
              Interactive Audio Comparison
            </p>
            <h2
              id="catalog-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Compare flagship studio HD voices
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter voices by accent or vibe"
          >
            {VOICE_FILTERS.map((tag) => {
              const active = filter === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tag)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "border-[#FF5C6C] bg-[#FF5C6C] text-black"
                      : "border-white/10 bg-[#121214] text-zinc-300 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredVoices.map((v) => {
            const active = player.playingId === v.id;
            const loading = player.loadingId === v.id;
            const isShared = sharedPickVoice?.id === v.id;

            return (
              <div
                key={v.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
                  active || isShared
                    ? "border-[#FF5C6C]/70 bg-[#161618]"
                    : "border-white/10 bg-[#121214] hover:border-white/20"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Volume2 className="h-4 w-4 shrink-0 text-[#FF5C6C]" />
                        <h3 className="text-base font-semibold text-white">
                          {v.name}
                        </h3>
                        <span className="rounded-full border border-white/10 bg-black px-2 py-0.5 text-[11px] font-medium text-zinc-300">
                          {v.accent}
                        </span>
                        {isShared && (
                          <span className="rounded-full bg-[#FF5C6C]/20 px-2 py-0.5 text-[11px] font-semibold text-[#FF5C6C]">
                            Picked
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs font-medium text-[#FF5C6C]">
                        {v.tag}
                      </p>
                      <p className="mt-1 text-xs text-zinc-400">{v.vibe}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => player.togglePlay(v)}
                      aria-label={
                        active ? `Stop ${v.name}` : `Play ${v.name} voice preview`
                      }
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform hover:scale-105 ${
                        active || loading
                          ? "bg-[#FF5C6C] text-black"
                          : "bg-white text-black"
                      }`}
                    >
                      {active ? (
                        <Square className="h-4 w-4 fill-current" />
                      ) : (
                        <Play className="h-4 w-4 translate-x-0.5 fill-current" />
                      )}
                    </button>
                  </div>

                  <p className="mt-4 text-sm italic leading-relaxed text-zinc-300">
                    &ldquo;{v.sample}&rdquo;
                  </p>
                  <p className="mt-3 text-xs text-zinc-500">
                    Best for: {v.bestFor}
                  </p>
                </div>

                <div>
                  <WaveformBars
                    active={active}
                    loading={loading}
                    progress={active ? player.progress : 0}
                  />
                  <div className="mt-3 flex items-center justify-between text-xs text-zinc-500">
                    <span>Speed: {formatSpeed(speed)}</span>
                    <button
                      type="button"
                      onClick={() => copyShareLink(v.id)}
                      className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-white"
                    >
                      {copiedId === v.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#FF5C6C]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Share voice
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {player.notice && (
          <p className="mt-4 text-xs text-zinc-400" role="status">
            {player.notice}
          </p>
        )}
      </section>

      {/* 46 Studio HD Voices + 1 Month Free Pro Banner */}
      <section className="rounded-3xl border border-[#FF5C6C]/35 bg-[#121214] p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5C6C]">
              Unlock All {TOTAL_STUDIO_VOICES} Studio HD Voices on Android
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Start free — get 1 month free Strawberry Pro for 2026 signups.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Try Strawberry right away in Free Guest Mode with zero login. Sign
              in inside the Android app to access all {TOTAL_STUDIO_VOICES}{" "}
              studio HD voices across American, British, Australian, and global
              accents, live 0.75x–1.5x speed control, offline device-voice
              failover, and 1 month free Strawberry Pro for 2026 signups.
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col">
            <a
              href={playStoreUrl("voice_matcher")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-[1.02]"
            >
              Install on Google Play
            </a>
            <Link
              href="/pro"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-black px-6 py-3 text-xs font-semibold text-zinc-200 transition-colors hover:border-[#FF5C6C]/50 hover:text-white"
            >
              See Strawberry Pro perks →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
