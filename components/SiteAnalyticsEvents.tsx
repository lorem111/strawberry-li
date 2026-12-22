"use client";

import { useEffect } from "react";
import { trackDiscordClick, trackPlayStoreClick } from "@/lib/analytics";

/**
 * Global delegated click tracker so every Google Play and Discord CTA across
 * all static/SSG pages automatically reports clean GA4 events with attribution.
 */
export default function SiteAnalyticsEvents() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.href;
      if (!href) return;

      const pagePath = window.location.pathname || "/";
      const ctaLabel = (anchor.textContent || "").trim().replace(/\s+/g, " ");

      if (href.includes("play.google.com/store/apps/details")) {
        trackPlayStoreClick({
          url: href,
          pagePath,
          ctaLabel,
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
