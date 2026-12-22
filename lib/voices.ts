export type VoiceAccent = "American" | "British" | "Australian";

export type VoiceFilter =
  | "All"
  | "American"
  | "British"
  | "Australian"
  | "Driving"
  | "Everyday";

export type MatcherUseCase = "driving" | "tasks" | "deep_dives";
export type MatcherVibe = "warm" | "crisp" | "relaxed";
export type MatcherAccent = "any" | "american" | "british" | "australian";

export interface MatcherAnswers {
  useCase: MatcherUseCase;
  vibe: MatcherVibe;
  accent: MatcherAccent;
}

export interface StudioVoice {
  id: string;
  name: string;
  accent: VoiceAccent;
  vibe: string;
  tag: string;
  audioUrl: string;
  sample: string;
  filters: Exclude<VoiceFilter, "All">[];
  bestFor: string;
  fallbackPitch: number;
  profile: {
    useCases: MatcherUseCase[];
    vibes: MatcherVibe[];
  };
}

export const TOTAL_STUDIO_VOICES = 46;

export const VOICE_SPEEDS = [0.75, 1.0, 1.25, 1.5] as const;

export const VOICE_FILTERS: readonly VoiceFilter[] = [
  "All",
  "American",
  "British",
  "Australian",
  "Driving",
  "Everyday",
] as const;

export const FLAGSHIP_VOICES: StudioVoice[] = [
  {
    id: "skylar",
    name: "Skylar",
    accent: "American",
    vibe: "Warm, conversational (default)",
    tag: "Everyday",
    audioUrl: "/audio/voices/skylar.mp3",
    sample:
      "Timer set for five minutes. Want a quick pasta sauce idea while you wait?",
    filters: ["American", "Everyday"],
    bestFor: "Timers, quick questions, and casual back-and-forth",
    fallbackPitch: 1.04,
    profile: {
      useCases: ["tasks", "driving"],
      vibes: ["warm"],
    },
  },
  {
    id: "daniel",
    name: "Daniel",
    accent: "American",
    vibe: "Calm and steady, easy on the ears",
    tag: "Driving",
    audioUrl: "/audio/voices/daniel.mp3",
    sample:
      "Traffic on your usual route looks clear. You should arrive in about fourteen minutes.",
    filters: ["American", "Driving"],
    bestFor: "Long drives, directions, and hands-free listening",
    fallbackPitch: 0.92,
    profile: {
      useCases: ["driving", "deep_dives"],
      vibes: ["warm", "relaxed"],
    },
  },
  {
    id: "gemma",
    name: "Gemma",
    accent: "British",
    vibe: "Clear British voice, crisp pacing",
    tag: "Quick Answers",
    audioUrl: "/audio/voices/gemma.mp3",
    sample:
      "Quantum computers use qubits that explore many possibilities at once instead of one by one.",
    filters: ["British", "Everyday"],
    bestFor: "Fast summaries and listening at 1.25×–1.5×",
    fallbackPitch: 1.06,
    profile: {
      useCases: ["tasks", "deep_dives"],
      vibes: ["crisp"],
    },
  },
  {
    id: "paige",
    name: "Paige",
    accent: "American",
    vibe: "Bright and upbeat",
    tag: "Brainstorming",
    audioUrl: "/audio/voices/paige.mp3",
    sample:
      "Good morning! Ready whenever you are — ask a question, snap a photo, or set an alarm.",
    filters: ["American", "Everyday"],
    bestFor: "Morning check-ins, talking through ideas, and photo questions",
    fallbackPitch: 1.1,
    profile: {
      useCases: ["tasks", "deep_dives"],
      vibes: ["crisp", "warm"],
    },
  },
  {
    id: "archie",
    name: "Archie",
    accent: "British",
    vibe: "Dry British humor, conversational",
    tag: "Longer Chats",
    audioUrl: "/audio/voices/archie.mp3",
    sample:
      "If you want to learn Spanish on your commute, we can practice five minutes a day hands-free.",
    filters: ["British", "Driving"],
    bestFor: "Language practice, rabbit holes, and road-trip chats",
    fallbackPitch: 0.96,
    profile: {
      useCases: ["deep_dives", "driving"],
      vibes: ["warm", "crisp"],
    },
  },
  {
    id: "arlo",
    name: "Arlo",
    accent: "Australian",
    vibe: "Laid-back Australian, friendly tone",
    tag: "Casual",
    audioUrl: "/audio/voices/arlo.mp3",
    sample:
      "No worries — I've remembered that you prefer short, bullet-point answers when you're driving.",
    filters: ["Australian", "Driving", "Everyday"],
    bestFor: "Unwinding in the evening and casual everyday questions",
    fallbackPitch: 0.98,
    profile: {
      useCases: ["driving", "tasks", "deep_dives"],
      vibes: ["relaxed"],
    },
  },
];

export const VOICE_BY_ID = new Map<string, StudioVoice>(
  FLAGSHIP_VOICES.map((voice) => [voice.id, voice])
);

export function formatSpeed(speed: number): string {
  return `${Number.isInteger(speed) ? `${speed}` : speed}x`;
}

export interface VoiceMatchResult {
  voice: StudioVoice;
  reason: string;
}

export function matchStudioVoice(answers: MatcherAnswers): VoiceMatchResult {
  let bestVoice = FLAGSHIP_VOICES[0];
  let bestScore = -1;

  for (const voice of FLAGSHIP_VOICES) {
    let score = 0;

    // Primary use case match (strong weight for primary slot)
    if (voice.profile.useCases[0] === answers.useCase) {
      score += 5;
    } else if (voice.profile.useCases.includes(answers.useCase)) {
      score += 3;
    }

    // Vibe match (strong weight for primary slot)
    if (voice.profile.vibes[0] === answers.vibe) {
      score += 5;
    } else if (voice.profile.vibes.includes(answers.vibe)) {
      score += 3;
    }

    // Accent preference
    if (answers.accent !== "any") {
      if (voice.accent.toLowerCase() === answers.accent) {
        score += 4;
      }
    } else {
      // Slight tie-breaker diversity when "any" is selected
      if (
        answers.useCase === "driving" &&
        answers.vibe === "warm" &&
        voice.id === "daniel"
      ) {
        score += 2;
      }
      if (
        answers.useCase === "deep_dives" &&
        answers.vibe === "warm" &&
        voice.id === "archie"
      ) {
        score += 2;
      }
      if (
        answers.useCase === "tasks" &&
        answers.vibe === "crisp" &&
        voice.id === "gemma"
      ) {
        score += 1;
      }
      if (answers.vibe === "relaxed" && voice.id === "arlo") {
        score += 2;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestVoice = voice;
    }
  }

  const useCaseLabel: Record<MatcherUseCase, string> = {
    driving: "driving and commutes",
    tasks: "quick tasks and timers",
    deep_dives: "longer chats and brainstorming",
  };

  const vibeLabel: Record<MatcherVibe, string> = {
    warm: "warm, natural",
    crisp: "crisp, clear",
    relaxed: "relaxed, easygoing",
  };

  const reason = `${bestVoice.name} has a ${vibeLabel[answers.vibe]} ${bestVoice.accent} voice that works well for ${useCaseLabel[answers.useCase]}.`;

  return { voice: bestVoice, reason };
}
