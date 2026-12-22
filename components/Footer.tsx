"use client";

import React, { useState } from "react";
import Link from "next/link";
import { DISCORD_INVITE_URL } from "@/lib/links";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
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
              Fast, hands-free AI voice assistant built natively for Android. Pure OLED minimalism,
              natural voices, and local-first privacy.
            </p>
          </div>

          <div className="md:col-span-2">
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Guides
            </h4>
            <nav className="flex flex-col gap-3 text-sm">
              <Link href="/replace-google-assistant" className="text-zinc-400 hover:text-white">
                Replace Google Assistant
              </Link>
              <Link href="/car-mode-voice-ai" className="text-zinc-400 hover:text-white">
                Car Mode Voice AI
              </Link>
              <Link href="/voice-assistant-without-login" className="text-zinc-400 hover:text-white">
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
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Resources
            </h4>
            <nav className="flex flex-col gap-3 text-sm">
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
              <a
                href="https://github.com/lorem111/strawberry-voice"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-white"
              >
                GitHub
              </a>
            </nav>
          </div>

          <div className="md:col-span-4">
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Release Updates
            </h4>
            {status === "success" ? (
              <p className="text-sm text-emerald-400">You&apos;re on the list!</p>
            ) : (
              <form className="flex flex-col gap-2.5 sm:flex-row" onSubmit={handleSubmit}>
                <input
                  type="email"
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
                  {status === "loading" ? "..." : "Join"}
                </button>
              </form>
            )}
            {status === "error" && (
              <p className="mt-2 text-xs text-red-400">Something went wrong. Please try again.</p>
            )}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-zinc-500 md:flex-row">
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
