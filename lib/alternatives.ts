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
    title: "Strawberry vs Google Assistant on Android",
    h1: "Strawberry vs Google Assistant on Android",
    description:
      "An honest comparison of Strawberry and Google Assistant on Android: smart-home control, conversational answers, car Bluetooth, local chat history, and using a voice assistant without logging in.",
    utmMedium: "seo_vs_google_assistant",
    verdict:
      "Google Assistant is still hard to beat if your home runs on Nest speakers, smart-home routines, or tight Google Workspace commands. Strawberry makes more sense if you mostly want a lightweight, open-source voice assistant on your power button that can hold a real conversation, works without an account, and keeps your history on your phone.",
    rows: [
      {
        feature: "Power-button launch",
        strawberry: "Yes — sets as Android's default assistant",
        competitor: "Yes — built into Android",
      },
      {
        feature: "Conversation & follow-ups",
        strawberry: "Built for back-and-forth AI questions",
        competitor: "Mostly single commands and web search links",
      },
      {
        feature: "Account required",
        strawberry: "No — works right away without logging in",
        competitor: "Requires a Google account",
      },
      {
        feature: "Car audio & hands-free driving",
        strawberry: "Simple Bluetooth Car Mode that keeps listening",
        competitor: "Android Auto and Google Driving Mode",
      },
      {
        feature: "Timers, alarms, Maps & media",
        strawberry: "Handled locally on your phone",
        competitor: "Handled natively",
      },
      {
        feature: "Voices & offline fallback",
        strawberry: "Wide voice selection, speed control, offline fallback",
        competitor: "Standard system voices",
      },
      {
        feature: "Chat history",
        strawberry: "Saved locally on your device",
        competitor: "Synced to your Google account",
      },
      {
        feature: "Smart home & routines",
        strawberry: "Not built in",
        competitor: "Deep Google Home & Nest integration",
      },
      {
        feature: "Open source",
        strawberry: "Yes",
        competitor: "No",
      },
    ],
    chooseStrawberry: [
      "You're tired of asking your phone a question and hearing 'Here's what I found on the web.'",
      "You want a lightweight, open-source utility you can bind to your power button without signing into anything.",
      "You'd rather keep your chat history on your phone instead of inside a Google activity dashboard.",
      "You want a simple hands-free loop over car Bluetooth that doesn't require tapping the screen between questions.",
    ],
    chooseCompetitor: [
      "Your house runs on Google Home routines, Nest speakers, smart lights, and broadcast announcements.",
      "You regularly use Google Assistant to send texts, check Gmail, or add items to Google Keep by voice.",
      "You already rely on Android Auto and don't want to change a setup that works well for you.",
    ],
    faqs: [
      {
        q: "Can Strawberry actually replace Google Assistant on the power button?",
        a: "Yes. Strawberry uses Android's standard VoiceInteractionService and assist intent, so you can select it under Settings → Default apps → Digital assistant app on Pixel, Samsung, OnePlus, Xiaomi, and most other Android phones.",
      },
      {
        q: "Do I lose timers, alarms, and Google Maps directions if I switch?",
        a: "No. Strawberry handles basic device actions locally — setting timers and alarms, starting Google Maps navigation, controlling media playback, and opening installed apps — without waiting on the cloud.",
      },
      {
        q: "Is it easy to switch back to Google Assistant?",
        a: "Yes. Changing your default digital assistant doesn't uninstall Google Assistant, and you can switch back in Android settings in a couple of taps.",
      },
    ],
  },
  {
    slug: "strawberry-vs-gemini-live",
    competitor: "Google Gemini Live",
    title: "Strawberry vs Google Gemini Live on Android",
    h1: "Strawberry vs Google Gemini Live on Android",
    description:
      "Comparing Strawberry and Google Gemini Live on Android — Google Workspace integration and live video vs no-login use, local chat history, open-source code, and simple car Bluetooth.",
    utmMedium: "seo_vs_gemini_live",
    verdict:
      "Gemini Live is great when you live inside Google's ecosystem and want voice access to Gmail, Calendar, Docs, or live camera video. Strawberry is a better fit if you want a quieter, open-source Android utility that works without logging in, keeps conversations on your device, and handles car Bluetooth and weak-signal fallbacks cleanly.",
    rows: [
      {
        feature: "Use without signing in",
        strawberry: "Yes — open it and start talking",
        competitor: "Requires a Google account",
      },
      {
        feature: "Default Android assistant",
        strawberry: "Yes (power button, widget, Quick Settings tile)",
        competitor: "Yes (replaces Google Assistant)",
      },
      {
        feature: "Where history lives",
        strawberry: "Locally on your phone",
        competitor: "Saved to your Google account / Gemini activity",
      },
      {
        feature: "Voices & speed",
        strawberry: "Large voice library, speed control, offline fallback",
        competitor: "Built-in preset voices",
      },
      {
        feature: "Car Bluetooth audio",
        strawberry: "Dedicated Car Mode with continuous hands-free loop",
        competitor: "General live voice session",
      },
      {
        feature: "Spotty signal / offline",
        strawberry: "Falls back to device speech; local actions still work",
        competitor: "Needs an active data connection",
      },
      {
        feature: "Google Workspace & live video",
        strawberry: "Not included",
        competitor: "Tight integration with Gmail, Docs, Drive, YouTube, and camera video",
      },
      {
        feature: "Open source",
        strawberry: "Yes",
        competitor: "No",
      },
    ],
    chooseStrawberry: [
      "You want to try a voice assistant without creating an account or tying it to your Google profile.",
      "You prefer local chat history on your phone and open-source client code you can inspect.",
      "You drive through weak signal areas and want timers, media controls, and a fallback voice to keep working.",
      "You want a minimal dark interface with lots of voice options and playback speed control.",
    ],
    chooseCompetitor: [
      "You use Google Workspace every day and want your assistant to read emails, check Calendar, or summarize YouTube videos.",
      "You want live real-time camera streaming inside a single Google ecosystem.",
      "You already pay for Google One AI Premium and prefer keeping everything under one roof.",
    ],
    faqs: [
      {
        q: "How is Strawberry's privacy setup different from Gemini Live?",
        a: "Strawberry keeps your chat history, saved memories, and attached photos locally on your phone instead of syncing them to a cloud activity dashboard. Voice and AI requests still go over encrypted connections to generate replies, and your chats aren't used for ad targeting. You can also use the app without signing in.",
      },
      {
        q: "What happens if I lose signal while driving?",
        a: "If streaming audio times out or mobile data drops, Strawberry falls back to your phone's built-in offline voice. Basic device actions like timers, alarms, media controls, and opening apps run locally, so those keep working too.",
      },
    ],
  },
  {
    slug: "strawberry-vs-chatgpt-voice",
    competitor: "ChatGPT Voice",
    title: "Strawberry vs ChatGPT Voice on Android",
    h1: "Strawberry vs ChatGPT Voice on Android",
    description:
      "Comparing Strawberry and ChatGPT Voice on Android: synced desktop chats and Custom GPTs vs power-button launch, native Android timers and navigation, no-login use, and car Bluetooth.",
    utmMedium: "seo_vs_chatgpt_voice",
    verdict:
      "ChatGPT Voice is hard to beat if you already live in ChatGPT on desktop and want every mobile voice chat synced to the same account, projects, and memory. Strawberry is built more like an Android system utility — it binds to your power button, handles timers and Maps directions locally, works smoothly over car Bluetooth, and doesn't ask you to log in first.",
    rows: [
      {
        feature: "Android default assistant",
        strawberry: "Yes — launches from the power button",
        competitor: "Primarily a standalone app",
      },
      {
        feature: "On-device Android actions",
        strawberry: "Timers, alarms, Maps navigation, media, app launch",
        competitor: "No native Android system actions",
      },
      {
        feature: "Car Bluetooth hands-free",
        strawberry: "Dedicated Car Mode with continuous listening",
        competitor: "Standard background audio",
      },
      {
        feature: "Use without an account",
        strawberry: "Yes — voice, actions, and photo questions work right away",
        competitor: "Voice requires signing into an OpenAI account",
      },
      {
        feature: "Desktop & web sync",
        strawberry: "Phone-only, stored locally",
        competitor: "Synced across web, desktop, and mobile",
      },
      {
        feature: "Voices & speed control",
        strawberry: "Wide voice library with adjustable speed",
        competitor: "9 preset voices",
      },
      {
        feature: "Open source",
        strawberry: "Yes",
        competitor: "No",
      },
    ],
    chooseStrawberry: [
      "You want one power-button hold to answer a question, set a pasta timer, or start Google Maps navigation.",
      "You want a lightweight, open-source Android utility rather than a full cross-platform chat workspace.",
      "You don't want to sign in or manage another account just to ask quick hands-free questions in the car.",
    ],
    chooseCompetitor: [
      "You use ChatGPT all day on your laptop and want your phone voice conversations waiting in the same sidebar.",
      "You rely on Custom GPTs, ChatGPT Projects, or OpenAI's cross-device memory.",
      "You already pay for ChatGPT and love its conversational voice experience inside that app.",
    ],
    faqs: [
      {
        q: "What's the practical difference between a standalone AI app and an Android default assistant?",
        a: "With a standalone app, you usually unlock your phone, open the app, and stay inside its chat window — and it can't trigger native Android timers, alarms, or Maps navigation. Because Strawberry hooks into Android's default assistant system and local intents, you can launch it from the power button and handle basic phone actions alongside normal questions.",
      },
      {
        q: "Can I ask Strawberry questions about photos too?",
        a: "Yes. You can snap a photo or share an image from another Android app into Strawberry and ask follow-up questions by voice.",
      },
    ],
  },
  {
    slug: "strawberry-vs-perplexity-voice",
    competitor: "Perplexity Voice",
    title: "Strawberry vs Perplexity on Android",
    h1: "Strawberry vs Perplexity on Android",
    description:
      "Comparing Strawberry and Perplexity on Android: cited web research and saved threads vs quick hands-free voice answers, no-login use, car Bluetooth audio, and local Android actions.",
    utmMedium: "seo_vs_perplexity_voice",
    verdict:
      "Perplexity is genuinely great for digging into a topic with live sources, citations, and saved research threads you can read later. Strawberry is aimed at simpler, eyes-free moments on Android — launching from your power button, keeping replies short enough to listen to while driving, running timers and Maps locally, and working without an account.",
    rows: [
      {
        feature: "Account required",
        strawberry: "No — works out of the box",
        competitor: "Account needed for full assistant features",
      },
      {
        feature: "Web research & citations",
        strawberry: "Short spoken answers (live web search on Pro)",
        competitor: "Deep multi-source answers with clickable citations",
      },
      {
        feature: "Car Bluetooth hands-free",
        strawberry: "Dedicated Car Mode with auto-listen loop",
        competitor: "General assistant overlay",
      },
      {
        feature: "On-device actions",
        strawberry: "Local timers, alarms, media, and Maps",
        competitor: "Cloud-routed assistant actions",
      },
      {
        feature: "Voices & offline fallback",
        strawberry: "Wide voice library, speed control, offline voice fallback",
        competitor: "Standard TTS voices",
      },
      {
        feature: "Where history lives",
        strawberry: "Locally on your phone",
        competitor: "Synced to your Perplexity library",
      },
      {
        feature: "Open source",
        strawberry: "Yes",
        competitor: "No",
      },
    ],
    chooseStrawberry: [
      "You want short spoken answers made for listening while walking or driving, not pages of links to read.",
      "You want simple car Bluetooth audio, local timers and navigation, and a fallback voice when coverage drops.",
      "You'd like an open-source app that works without logging in and keeps history on your phone.",
    ],
    chooseCompetitor: [
      "You mainly use your assistant as a research tool and want clickable sources, follow-up threads, and a synced library.",
      "You spend more time reading cited answers on screen than listening hands-free.",
    ],
    faqs: [
      {
        q: "Which one is easier to use while driving?",
        a: "If you want to keep your eyes on the road, Strawberry is built specifically for that: Car Mode routes audio over car Bluetooth hands-free, keeps listening after each reply so you don't have to tap the screen, and switches to your phone's offline voice if highway signal drops.",
      },
      {
        q: "Does Strawberry have live web search like Perplexity?",
        a: "Strawberry Pro includes live web search for up-to-date answers, though it summarizes results briefly for speech rather than laying out a full multi-citation research page like Perplexity does.",
      },
    ],
  },
];

export const ALTERNATIVE_BY_SLUG: ReadonlyMap<string, AlternativeSpec> = new Map(
  ALTERNATIVES.map((a) => [a.slug, a])
);
