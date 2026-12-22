"use client";

import { useEffect } from "react";
import { trackDiscordClick, trackPlayStoreClick } from "@/lib/analytics";

const ACQ_STORAGE_KEY = "strawberry_acq_v1";

interface AcquisitionRecord {
  source: string;
  landing_path: string;
}

function sanitizeToken(raw: string, fallback = "direct"): string {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/^www\./, "")
    .replace(/[^a-z0-9._-]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 64);
  return cleaned || fallback;
}

function classifyReferrer(referrer: string, currentHost: string): string {
  if (!referrer) return "direct";
  let host: string;
  try {
    host = new URL(referrer).hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return "direct";
  }

  const normalizedCurrent = currentHost.toLowerCase().replace(/^www\./, "");
  if (
    !host ||
    host === normalizedCurrent ||
    host === "strawberry.li" ||
    host.endsWith(".strawberry.li")
  ) {
    return "direct";
  }

  if (host === "chatgpt.com" || host.endsWith(".chatgpt.com") || host === "chat.openai.com") {
    return "chatgpt";
  }
  if (host === "perplexity.ai" || host.endsWith(".perplexity.ai")) {
    return "perplexity";
  }
  if (host === "claude.ai" || host.endsWith(".claude.ai")) {
    return "claude";
  }
  if (host === "gemini.google.com") {
    return "gemini";
  }
  if (host.includes("google.")) {
    return "google_organic";
  }
  if (host === "bing.com" || host.endsWith(".bing.com")) {
    return "bing_organic";
  }
  if (host === "duckduckgo.com" || host.endsWith(".duckduckgo.com")) {
    return "duckduckgo";
  }
  if (host === "reddit.com" || host.endsWith(".reddit.com")) {
    return "reddit";
  }
  if (host === "news.ycombinator.com") {
    return "hackernews";
  }
  if (host === "github.com" || host.endsWith(".github.com")) {
    return "github";
  }
  if (host === "alternativeto.net" || host.endsWith(".alternativeto.net")) {
    return "alternativeto";
  }
  if (host === "futuretools.io" || host.endsWith(".futuretools.io")) {
    return "futuretools";
  }

  return sanitizeToken(host, "referral");
}

function landingPathToSlug(pathname: string): string {
  const trimmed = pathname.replace(/^\/+|\/+$/g, "");
  if (!trimmed) return "homepage";
  return sanitizeToken(trimmed.replace(/\//g, "_"), "homepage");
}

function captureOrReadAcquisition(): AcquisitionRecord {
  const fallback: AcquisitionRecord = {
    source: "direct",
    landing_path: typeof window !== "undefined" ? window.location.pathname || "/" : "/",
  };

  if (typeof window === "undefined") return fallback;

  try {
    const existingRaw = window.sessionStorage.getItem(ACQ_STORAGE_KEY);
    if (existingRaw) {
      const parsed = JSON.parse(existingRaw) as Partial<AcquisitionRecord>;
      if (parsed && typeof parsed.source === "string" && parsed.source) {
        return {
          source: parsed.source,
          landing_path:
            typeof parsed.landing_path === "string" && parsed.landing_path
              ? parsed.landing_path
              : "/",
        };
      }
    }
  } catch {
    // Ignore storage read errors in restricted browsers
  }

  const urlParams = new URLSearchParams(window.location.search);
  const utmSource = urlParams.get("utm_source");
  const source = utmSource
    ? sanitizeToken(utmSource, "direct")
    : classifyReferrer(document.referrer || "", window.location.hostname || "");
  const landing_path = window.location.pathname || "/";
  const record: AcquisitionRecord = { source, landing_path };

  try {
    window.sessionStorage.setItem(ACQ_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Ignore storage write errors in restricted browsers
  }

  return record;
}

function enrichPlayStoreHref(anchor: HTMLAnchorElement, acq: AcquisitionRecord): string {
  const rawHref = anchor.href;
  try {
    const url = new URL(rawHref);
    const existingRef = url.searchParams.get("referrer") || "";
    const refParams = new URLSearchParams(existingRef);

    const origMedium =
      anchor.dataset.strawberryOrigMedium || refParams.get("utm_medium") || "website";
    const origContent =
      anchor.dataset.strawberryOrigContent ||
      refParams.get("utm_content") ||
      (origMedium !== "website" && origMedium !== "web"
        ? origMedium
        : refParams.get("utm_campaign") || "cta");

    anchor.dataset.strawberryOrigMedium = origMedium;
    anchor.dataset.strawberryOrigContent = origContent;

    const enrichedRef = new URLSearchParams();
    enrichedRef.set("utm_source", acq.source);
    enrichedRef.set("utm_medium", origMedium);
    enrichedRef.set("utm_campaign", landingPathToSlug(acq.landing_path));
    enrichedRef.set("utm_content", origContent);

    url.searchParams.set("referrer", enrichedRef.toString());
    const enrichedHref = url.toString();
    anchor.href = enrichedHref;
    return enrichedHref;
  } catch {
    return rawHref;
  }
}

/**
 * Captures the true original acquisition source once per browser session,
 * dynamically enriches Google Play Install Referrer parameters on click,
 * and reports clean GA4 events with attribution across all pages.
 */
export default function SiteAnalyticsEvents() {
  useEffect(() => {
    const sessionAcq = captureOrReadAcquisition();

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.href;
      if (!href) return;

      const pagePath = window.location.pathname || "/";
      const ctaLabel = (anchor.textContent || "").trim().replace(/\s+/g, " ");

      if (href.includes("play.google.com/store/apps/details")) {
        const acq = captureOrReadAcquisition() || sessionAcq;
        const enrichedHref = enrichPlayStoreHref(anchor, acq);
        trackPlayStoreClick({
          url: enrichedHref,
          pagePath,
          ctaLabel,
          acquisitionSource: acq.source,
          landingPath: acq.landing_path,
        });
      } else if (href.includes("discord.gg/")) {
        trackDiscordClick(pagePath);
      }
    };

    document.addEventListener("click", onClick, { capture: true });
    return () => {
      document.removeEventListener("click", onClick, { capture: true });
    };
  }, []);

  return null;
}
