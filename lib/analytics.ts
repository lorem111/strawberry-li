export type AnalyticsParamValue = string | number | boolean | undefined;

declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js",
      targetOrEvent: string | Date,
      params?: Record<string, AnalyticsParamValue>
    ) => void;
  }
}

export function trackEvent(
  eventName: string,
  params: Record<string, AnalyticsParamValue> = {}
): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }
  const cleanParams: Record<string, AnalyticsParamValue> = {};
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== "") {
      cleanParams[k] = v;
    }
  }
  window.gtag("event", eventName, cleanParams);
}

export function parsePlayStoreAttribution(rawUrl: string): {
  placement: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmContent?: string;
} {
  try {
    const parsed = new URL(rawUrl);
    const referrer = parsed.searchParams.get("referrer") || "";
    const refParams = new URLSearchParams(referrer);
    const utmSource = refParams.get("utm_source") || "strawberry_li";
    const utmMedium = refParams.get("utm_medium") || "website";
    const utmCampaign = refParams.get("utm_campaign") || "direct";
    const utmContent = refParams.get("utm_content") || undefined;
    const placement =
      utmContent ||
      (utmMedium !== "website" && utmMedium !== "web"
        ? utmMedium
        : utmCampaign || "unknown");
    return { placement, utmSource, utmMedium, utmCampaign, utmContent };
  } catch {
    return {
      placement: "unknown",
      utmSource: "strawberry_li",
      utmMedium: "website",
      utmCampaign: "direct",
    };
  }
}

export function trackPlayStoreClick(params: {
  url: string;
  pagePath: string;
  ctaLabel?: string;
  acquisitionSource?: string;
  landingPath?: string;
}): void {
  const attr = parsePlayStoreAttribution(params.url);
  trackEvent("play_store_click", {
    link_url: params.url,
    page_path: params.pagePath,
    placement: attr.placement,
    utm_source: attr.utmSource,
    utm_medium: attr.utmMedium,
    utm_campaign: attr.utmCampaign,
    utm_content: attr.utmContent,
    acquisition_source: params.acquisitionSource || attr.utmSource,
    landing_path: params.landingPath,
    cta_label: params.ctaLabel?.slice(0, 80),
  });
}

export function trackVoicePreviewPlay(params: {
  voiceId: string;
  voiceName: string;
  speed: number;
  surface: "homepage" | "voices_matcher" | "voices_catalog";
}): void {
  trackEvent("voice_preview_play", {
    voice_id: params.voiceId,
    voice_name: params.voiceName,
    playback_speed: params.speed,
    surface: params.surface,
  });
}

export function trackVoiceShareCopy(voiceId: string): void {
  trackEvent("voice_share_copy", {
    voice_id: voiceId,
  });
}

export function trackDiscordClick(pagePath: string): void {
  trackEvent("discord_click", {
    page_path: pagePath,
  });
}

export function trackNewsletterSubscribe(pagePath: string): void {
  trackEvent("newsletter_subscribe", {
    page_path: pagePath,
  });
}
