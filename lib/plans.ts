import { CHRISTMAS_2026_OFFER_COPY, FOUNDING_USER_OFFER_COPY } from "./promo";

export const PRO_PLAN = {
  name: "Strawberry Pro",
  price: "4.99",
  priceLabel: "€4.99/month",
  currency: "EUR",
  interval: "month",
  hdVoiceMultiplier: 15,
  features: [
    "15× the Free HD voice allowance",
    "Stronger Pro AI model for longer or trickier questions",
    "Live web search for current news, scores, and local info",
    "All 46 voices with adjustable playback speed",
    "Automatic fallback to your phone's offline voice when signal drops",
  ],
} as const;

export const CHRISTMAS_2026 = {
  campaign: "christmas_2026",
  foundingCampaign: "v2_founding_pro",
  title: "Christmas 2026 Offer",
  newSignupMonths: 1,
  newSignupDays: 30,
  earlyUserMonths: 3,
  newSignupHeadline: "30 days of Strawberry Pro free",
  earlyUserHeadline: "3 months of Strawberry Pro free for early users",
  summary: CHRISTMAS_2026_OFFER_COPY,
  foundingSummary: FOUNDING_USER_OFFER_COPY,
} as const;

export interface PlanComparisonRow {
  readonly feature: string;
  readonly guest: string;
  readonly freeAccount: string;
  readonly pro: string;
}

export const PLAN_COMPARISON_ROWS: readonly PlanComparisonRow[] = [
  {
    feature: "Price",
    guest: "Free",
    freeAccount: "Free",
    pro: PRO_PLAN.priceLabel,
  },
  {
    feature: "Account required",
    guest: "No",
    freeAccount: "Google Sign-In",
    pro: "Google Sign-In",
  },
  {
    feature: "Voice & text chats",
    guest: "Included",
    freeAccount: "Included",
    pro: "Included",
  },
  {
    feature: "Timers, alarms & Car Mode",
    guest: "Included",
    freeAccount: "Included",
    pro: "Included",
  },
  {
    feature: "Voice playback",
    guest: "Device voice",
    freeAccount: "46 HD voices (free allowance)",
    pro: "15× free HD voice allowance",
  },
  {
    feature: "Pro AI model",
    guest: "—",
    freeAccount: "—",
    pro: "Included",
  },
  {
    feature: "Live web search",
    guest: "—",
    freeAccount: "—",
    pro: "Included",
  },
  {
    feature: "Chat & memory storage",
    guest: "On your phone",
    freeAccount: "On your phone",
    pro: "On your phone",
  },
] as const;

export const PRIVACY_DISCLOSURE =
  "Your chat history and memories stay on your Android device. Voice and AI requests are sent over encrypted connections and are never used for ad targeting.";
