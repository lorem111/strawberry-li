"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { playStoreUrl } from "@/lib/links";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Features", href: "/#features" },
    { name: "Voices", href: "/#voices" },
    { name: "Pro", href: "/pro" },
    { name: "Car Mode", href: "/car-mode-voice-ai" },
    { name: "Default Assistant", href: "/replace-google-assistant" },
    { name: "Blog", href: "/blog" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-85">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5C6C]" />
          <span className="text-base font-semibold tracking-tight text-white">Strawberry</span>
        </Link>

        <div className="hidden md:flex md:items-center md:gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-zinc-400 transition-colors hover:text-white"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex md:items-center md:gap-3">
          <a
            href={playStoreUrl({
              source: "strawberry_li",
              medium: "navbar_cta",
              campaign: "website",
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-black transition-transform hover:scale-105"
          >
            Get on Google Play
          </a>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full p-2 text-zinc-300 md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-b border-white/10 bg-black px-6 pb-6 pt-2 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-300 hover:bg-white/5 hover:text-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <a
              href={playStoreUrl({
                source: "strawberry_li",
                medium: "navbar_mobile_cta",
                campaign: "website",
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 rounded-full bg-white px-4 py-2.5 text-center text-sm font-semibold text-black"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Get on Google Play
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
