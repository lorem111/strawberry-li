export interface ComparisonRow {
  feature: string;
  strawberry: string;
  competitor: string;
}

export interface AlternativeFaq {
  q: string;
  a: string;
}

export interface AlternativeSpec {
  slug: string;
  competitor: string;
  title: string;
  h1: string;
  description: string;
  utmMedium: string;
  verdict: string;
  rows: readonly ComparisonRow[];
  chooseStrawberry: readonly string[];
  chooseCompetitor: readonly string[];
  faqs: readonly AlternativeFaq[];
}

export const ALTERNATIVES: readonly AlternativeSpec[] = [
  {
    slug: "strawberry-vs-google-assistant",
    competitor: "Google Assistant",
    title: "Strawberry vs Google Assistant on Android (2026 Comparison)",
    h1: "Strawberry vs Google Assistant on Android",
    description:
      "Honest comparison of Strawberry 2.0 vs Google Assistant: conversational AI depth, on-device Android actions, Bluetooth Car Mode, no-login Guest Mode, and privacy.",
    utmMedium: "seo_vs_google_assistant",
    verdict:
      "Keep Google Assistant if you rely heavily on deep Google Home routines and Nest hardware; switch to Strawberry if you want a fast, real conversational AI bound to your power button with Bluetooth Car Mode, local chat history, and zero mandatory login.",
    rows: [
      { feature: "Android Default Assistant (Power Button)", strawberry: "Yes (VoiceInteractionService)", competitor: "Yes (built-in)" },
      { feature: "Multi-turn AI Reasoning & Follow-ups", strawberry: "Native frontier LLM conversations", competitor: "Legacy command parser / web search fallback" },
      { feature: "Use Without Account / Login", strawberry: "Yes — instant Free Guest Mode", competitor: "Requires Google account" },
      { feature: "Bluetooth Car Mode (HFP/SCO Loop)", strawberry: "Dedicated hands-free loop + pure OLED UI", competitor: "Android Auto / Driving Mode" },
      { feature: "On-Device Timers, Alarms, Maps & Media", strawberry: "Yes (fast offline router)", competitor: "Yes" },
      { feature: "Voice Selection & Speed Control", strawberry: "46 HD streaming voices + 0.75x–1.50x + offline fallback", competitor: "Limited system voices" },
      { feature: "Chat History Storage", strawberry: "Stored locally on device (encrypted AI requests)", competitor: "Cloud-synced to Google account" },
      { feature: "Smart Home / Google Home Routines", strawberry: "Not built-in", competitor: "Deep native Google Home integration" },
    ],
    chooseStrawberry: [
      "You want real back-and-forth AI answers from your power button instead of 'Here is what I found on the web'.",
      "You drive often and want continuous Bluetooth hands-free conversation without touching the screen.",
      "You want to test immediately in Free Guest Mode with chat history stored locally on your phone.",
      "You care about instant launch speed on a glare-free pure #000000 OLED interface.",
    ],
    chooseCompetitor: [
      "Your daily workflow revolves around Google Home smart-home routines, Nest speakers, and broadcast commands.",
      "You rely on tight Google Workspace actions (reading Gmail threads or editing Google Keep notes by voice).",
    ],
    faqs: [
      {
        q: "Can Strawberry really replace Google Assistant on my Android power button?",
        a: "Yes. Strawberry implements Android's standard VoiceInteractionService and ACTION_ASSIST intent, so you can select it in Settings → Default apps → Digital assistant app on Samsung, Pixel, Xiaomi, and OnePlus phones.",
      },
      {
        q: "Will I lose timers, alarms, and Google Maps voice navigation if I switch?",
        a: "No. Strawberry includes an on-device offline action router that handles timers, alarms, Google Maps turn-by-turn navigation, media controls (play/pause/skip), and launching installed apps.",
      },
      {
        q: "Can I switch back to Google Assistant anytime?",
        a: "Yes. Changing Android's default digital assistant app is reversible in two taps and does not uninstall Google Assistant.",
      },
    ],
  },
  {
    slug: "strawberry-vs-gemini-live",
    competitor: "Google Gemini Live",
    title: "Strawberry vs Google Gemini Live on Android (2026 Comparison)",
    h1: "Strawberry vs Google Gemini Live on Android",
    description:
      "Compare Strawberry 2.0 vs Google Gemini Live for Android: no-login Free Guest Mode, local chat history, Bluetooth Car Mode, 46 HD voices, and pure OLED minimalism.",
    utmMedium: "seo_vs_gemini_live",
    verdict:
      "Choose Gemini Live if you want deep Google Workspace extensions and tight YouTube/Gmail integration; choose Strawberry if you want instant zero-login Guest Mode, local-only chat storage, 46 customizable voices with speed control, and a dedicated Bluetooth Car Mode.",
    rows: [
      { feature: "Try Without Signing In", strawberry: "Yes — instant Free Guest Mode", competitor: "Requires Google account" },
      { feature: "Default Android Assistant Support", strawberry: "Yes (power button + widget + QS tile)", competitor: "Yes (replaces Google Assistant)" },
      { feature: "Chat & Photo History Storage", strawberry: "Stored locally on device (encrypted AI requests)", competitor: "Stored in Google account / Gemini Apps Activity" },
      { feature: "HD Voices & Playback Speed", strawberry: "46 HD voices + 0.75x–1.50x + offline failover", competitor: "10 preset voices" },
      { feature: "Dedicated Bluetooth Car Mode", strawberry: "Yes — HFP/SCO routing + auto-listen loop", competitor: "General live voice session" },
      { feature: "Offline Voice & Action Failover", strawberry: "Automatic fallback to device TTS + offline actions", competitor: "Requires live network connection" },
      { feature: "Google Workspace (Gmail/Docs/Drive)", strawberry: "Not bundled", competitor: "Deep native Google Workspace extensions" },
    ],
    chooseStrawberry: [
      "You want local-only conversation history that never sits in a cloud activity dashboard.",
      "You want to launch and talk in 2 seconds with zero sign-in wall.",
      "You drive through tunnels or spotty rural coverage and need automatic offline voice failover.",
      "You prefer a distraction-free pure black OLED UI with 46 voice options and adjustable speed.",
    ],
    chooseCompetitor: [
      "You already pay for Google One AI Premium and want voice access to your Gmail, Calendar, Docs, and YouTube.",
      "You want live real-time camera video streaming inside a single Google ecosystem.",
    ],
    faqs: [
      {
        q: "How is Strawberry's privacy model different from Gemini Live?",
        a: "Strawberry stores your conversation history, memories, and attached photos locally on your Android device, while voice and AI requests are processed over encrypted connections without using your chats for ad targeting. You can also start without an account in Free Guest Mode.",
      },
      {
        q: "What happens if my signal drops mid-commute?",
        a: "Strawberry automatically fails over from HD streaming voices to your device's offline TTS engine and still executes on-device timers, alarms, media controls, and app launches locally.",
      },
    ],
  },
  {
    slug: "strawberry-vs-chatgpt-voice",
    competitor: "ChatGPT Voice",
    title: "Strawberry vs ChatGPT Voice on Android (2026 Comparison)",
    h1: "Strawberry vs ChatGPT Voice on Android",
    description:
      "Compare Strawberry 2.0 vs ChatGPT Voice for Android users: native Default Assistant binding, on-device Android actions, Bluetooth Car Mode, and Free Guest Mode.",
    utmMedium: "seo_vs_chatgpt_voice",
    verdict:
      "ChatGPT Voice is great inside the ChatGPT app for synced desktop-to-mobile threads; Strawberry is built natively as an Android OS assistant — binding to your power button, running real device actions (timers, navigation, media), and working hands-free over car Bluetooth without mandatory login.",
    rows: [
      { feature: "Set as Android Default Assistant", strawberry: "Yes — native VoiceInteractionService", competitor: "Limited / primarily standalone app" },
      { feature: "On-Device Android Actions", strawberry: "Timers, alarms, Maps nav, media, app launch", competitor: "No native Android system control" },
      { feature: "Bluetooth Car Mode (HFP/SCO)", strawberry: "Built-in car audio routing & continuous loop", competitor: "Background audio, no dedicated Car Mode" },
      { feature: "Free Guest Mode (No Account)", strawberry: "Yes — voice, actions & photo Q&A immediately", competitor: "Voice requires OpenAI account sign-in" },
      { feature: "Voice Library", strawberry: "46 HD streaming voices + speed control", competitor: "9 built-in voices" },
      { feature: "Desktop / Web Chat Sync", strawberry: "Local-first on Android (private by default)", competitor: "Full cloud sync across web, iOS, desktop" },
    ],
    chooseStrawberry: [
      "You want one power-button press to both answer complex questions and set timers, alarms, or Maps navigation.",
      "You want a native Android voice UX (Home Widget, Quick Settings tile, Car Mode, OLED dark theme).",
      "You don't want another subscription or mandatory account just to ask quick hands-free questions.",
    ],
    chooseCompetitor: [
      "You live inside ChatGPT on desktop and want every mobile voice conversation synced into your OpenAI web history.",
      "You rely heavily on Custom GPTs and OpenAI's cross-device memory.",
    ],
    faqs: [
      {
        q: "Why does native Android integration matter compared to ChatGPT Voice?",
        a: "ChatGPT Voice lives inside a chat app and cannot trigger native Android timers, alarms, turn-by-turn navigation, or reliable car Bluetooth HFP handoffs. Strawberry is engineered around Android's VoiceInteractionService and offline action intents.",
      },
      {
        q: "Does Strawberry support photo questions like ChatGPT?",
        a: "Yes. You can snap a photo or share an image from Android directly into Strawberry and ask follow-up questions by voice.",
      },
    ],
  },
  {
    slug: "strawberry-vs-perplexity-voice",
    competitor: "Perplexity Voice",
    title: "Strawberry vs Perplexity Voice Assistant on Android (2026 Comparison)",
    h1: "Strawberry vs Perplexity Voice on Android",
    description:
      "Compare Strawberry 2.0 vs Perplexity Assistant on Android: instant Free Guest Mode, 46 HD streaming voices, Bluetooth Car Mode, local privacy, and offline action routing.",
    utmMedium: "seo_vs_perplexity_voice",
    verdict:
      "Perplexity excels at cited web research threads; Strawberry is tuned for fast, eyes-free everyday Android voice control — with 46 natural voices, Bluetooth Car Mode, instant zero-login Guest Mode, and local-only chat history.",
    rows: [
      { feature: "Instant No-Login Guest Mode", strawberry: "Yes — full voice & actions immediately", competitor: "Account needed for full assistant features" },
      { feature: "Bluetooth Car Mode & Driving Loop", strawberry: "Dedicated HFP/SCO Car Mode + OLED night UI", competitor: "General assistant overlay" },
      { feature: "Voice Options & Speed Control", strawberry: "46 HD voices + 0.75x–1.50x + offline failover", competitor: "Standard TTS voices" },
      { feature: "On-Device Offline Action Fast-Path", strawberry: "Instant local timers, alarms, media & Maps", competitor: "Cloud-dependent assistant routing" },
      { feature: "Chat History Storage", strawberry: "Stored locally on device (encrypted AI requests)", competitor: "Cloud-stored Perplexity threads" },
      { feature: "Web Search & Citations", strawberry: "Concise spoken answers + Live Web Search on Pro", competitor: "Deep multi-source cited research UI" },
    ],
    chooseStrawberry: [
      "You want spoken-first replies designed for ears (not dense citation cards meant for reading).",
      "You need rock-solid Bluetooth Car Mode, offline voice failover, and instant local timers/navigation.",
      "You want local-only chat history with zero account required.",
    ],
    chooseCompetitor: [
      "You primarily want deep multi-link web research with clickable academic/news citations saved to a cloud library.",
    ],
    faqs: [
      {
        q: "Is Strawberry better than Perplexity for driving?",
        a: "Yes for eyes-free commutes. Strawberry's Car Mode uses Android Bluetooth HFP/SCO routing, a continuous hands-free voice loop, glare-free pure black OLED UI, and automatic offline TTS failover when highway signal drops.",
      },
    ],
  },
];

export const ALTERNATIVE_BY_SLUG: ReadonlyMap<string, AlternativeSpec> = new Map(
  ALTERNATIVES.map((a) => [a.slug, a])
);
