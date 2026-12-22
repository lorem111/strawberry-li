import { CHRISTMAS_2026_OFFER_COPY, FOUNDING_USER_OFFER_COPY } from "./promo";

export const PRO_PLAN = {
  name: "Strawberry Pro",
  price: "4.99",
  priceLabel: "€4.99/month",
  currency: "EUR",
  interval: "month",
  hdVoiceMultiplier: 15,
  features: [
    "15× the Free plan's HD streaming voice allowance",
    "Flagship Pro AI for faster, deeper answers",
    "Live web search for real-time answers",
    "All 46 natural HD voices with adjustable speed",
    "Priority streaming and seamless offline voice fallback",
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
    feature: "Voice & text conversations",
    guest: "Included",
    freeAccount: "Included",
    pro: "Included",
  },
  {
    feature: "On-device actions & Car Mode",
    guest: "Included",
    freeAccount: "Included",
    pro: "Included",
  },
  {
    feature: "Voice output",
    guest: "Device voice",
    freeAccount: "46 HD voices (Free allowance)",
    pro: "15× Free HD streaming allowance",
  },
  {
    feature: "Flagship Pro AI",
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
    feature: "Local chat & memory storage",
    guest: "On your device",
    freeAccount: "On your device",
    pro: "On your device",
  },
] as const;

export const PRIVACY_DISCLOSURE =
  "Chat history and memories are stored locally on your Android device; voice and AI requests are processed over encrypted connections without using your chats for ad targeting.";
