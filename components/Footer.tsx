"use client";

import React, { useState } from "react";
import Link from "next/link";
import { DISCORD_INVITE_URL } from "@/lib/links";
import { trackNewsletterSubscribe } from "@/lib/analytics";
import { PRIVACY_DISCLOSURE } from "@/lib/plans";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("loading");
    setFeedback("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        message?: string;
        error?: string;
        alreadySubscribed?: boolean;
      };

      if (res.ok) {
        setStatus("success");
        if (!data.alreadySubscribed) {
          trackNewsletterSubscribe(window.location.pathname || "/");
        }
        setFeedback(
          data.message || "You're subscribed to Strawberry release notes and Android updates."
        );
        setEmail("");
      } else {
        setStatus("error");
        setFeedback(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setFeedback("Unable to connect right now. Please try again.");
    }
  };

  return (
    <footer className="w-full border-t border-white/10 bg-black py-16 text-zinc-300">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="flex flex-col gap-4 md:col-span-4">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5C6C]" />
              <span className="text-lg font-bold tracking-tight text-white">Strawberry</span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-zinc-400">
              Hands-free AI voice assistant built natively for Android. {PRIVACY_DISCLOSURE}
            </p>
          </div>

          <div className="md:col-span-2">
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-zinc-400">
              Guides
            </h4>
            <nav className="flex flex-col gap-3 text-sm">
              <Link href="/replace-google-assistant" className="text-zinc-400 hover:text-white">
                Replace Google Assistant
              </Link>
              <Link href="/car-mode-voice-ai" className="text-zinc-400 hover:text-white">
                Car Mode Voice AI
              </Link>
              <Link
                href="/voice-assistant-without-login"
                className="text-zinc-400 hover:text-white"
              >
                No-Login Guest Mode
              </Link>
              <Link href="/download" className="text-zinc-400 hover:text-white">
                Download &amp; QR
              </Link>
              <Link href="/alternatives" className="text-zinc-400 hover:text-white">
                Comparisons
              </Link>
            </nav>
          </div>

          <div className="md:col-span-2">
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-zinc-400">
              Product
            </h4>
            <nav className="flex flex-col gap-3 text-sm">
              <Link href="/voices" className="text-zinc-400 hover:text-white">
                Voices
              </Link>
              <Link href="/pro" className="text-zinc-400 hover:text-white">
                Strawberry Pro
              </Link>
              <Link href="/christmas-2026" className="text-zinc-400 hover:text-white">
                Christmas 2026 Offer
              </Link>
              <Link href="/blog" className="text-zinc-400 hover:text-white">
                Blog
              </Link>
              <Link href="/get-started" className="text-zinc-400 hover:text-white">
                Quick Start
              </Link>
              <a
                href={DISCORD_INVITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-white"
              >
                Discord
              </a>
            </nav>
          </div>

          <div className="md:col-span-4">
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-widest text-zinc-400">
              Release Updates
            </h4>
            <p className="mb-4 text-xs leading-relaxed text-zinc-400">
              Get release notes, new voices, and Android updates. Unsubscribe anytime.
            </p>
            {status === "success" ? (
              <p role="status" aria-live="polite" className="text-sm text-emerald-400">
                {feedback}
              </p>
            ) : (
              <form className="flex flex-col gap-2.5 sm:flex-row" onSubmit={handleSubmit}>
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address for Strawberry release notes and Android updates
                </label>
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  aria-label="Email address for Strawberry release notes and Android updates"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full rounded-full border border-white/15 bg-[#121214] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#FF5C6C] focus:outline-none"
                  disabled={status === "loading"}
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="shrink-0 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black hover:bg-zinc-200 disabled:opacity-50"
                >
                  {status === "loading" ? "..." : "Subscribe"}
                </button>
              </form>
            )}
            {status === "error" && (
              <p role="status" aria-live="polite" className="mt-2 text-xs text-red-400">
                {feedback}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-zinc-400 md:flex-row">
          <span>&copy; {currentYear} Strawberry. All rights reserved.</span>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <a href="mailto:hello@strawberry.li" className="hover:text-white">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
