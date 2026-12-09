"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const CONSENT_COOKIE = "brandops_cookie_consent";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 365; // 1 year

function getCookieValue(name: string): string | null {
  if (typeof document === "undefined") return null;
  const prefix = `${name}=`;
  const parts = document.cookie.split(";");
  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.startsWith(prefix)) {
      return decodeURIComponent(trimmed.slice(prefix.length));
    }
  }
  return null;
}

function setCookieValue(name: string, value: string, maxAgeSeconds: number) {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=${encodeURIComponent(value)}; max-age=${maxAgeSeconds}; path=/; SameSite=Lax`;
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const existing = getCookieValue(CONSENT_COOKIE);
    if (!existing) {
      const timer = window.setTimeout(() => setVisible(true), 600);
      return () => window.clearTimeout(timer);
    }
  }, []);

  function handleChoice(choice: "all" | "essential") {
    setCookieValue(CONSENT_COOKIE, choice, MAX_AGE_SECONDS);
    if (choice === "all") {
      setCookieValue("brandops_prefs", "analytics_enabled", MAX_AGE_SECONDS);
    } else {
      // Clear optional preference cookie if user chose essential only
      setCookieValue("brandops_prefs", "", 0);
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-5 left-5 right-5 sm:right-auto sm:max-w-[400px] z-[9980] rounded-xl border border-white/15 bg-[#0e0e0e]/95 backdrop-blur-md p-5 shadow-2xl text-white"
    >
      <div className="flex items-center gap-2 mb-2">
        <span className="inline-block w-4 h-[2px] bg-[#e50914]" />
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#e50914]">
          Cookie Notice
        </span>
      </div>

      <p className="text-[13px] leading-relaxed text-white/75 mb-4">
        BrandOps uses essential cookies to keep this site running smoothly and
        optional preference cookies to remember your browsing settings. Read our{" "}
        <Link
          href="/cookie-policy"
          className="text-white underline underline-offset-4 hover:text-[#e50914] transition-colors"
        >
          Cookie Policy
        </Link>{" "}
        and{" "}
        <Link
          href="/privacy-policy"
          className="text-white underline underline-offset-4 hover:text-[#e50914] transition-colors"
        >
          Privacy Policy
        </Link>
        .
      </p>

      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => handleChoice("all")}
          className="px-4 py-2 rounded-full bg-[#e50914] hover:bg-[#c80710] text-white font-mono text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer"
        >
          Accept All
        </button>
        <button
          type="button"
          onClick={() => handleChoice("essential")}
          className="px-4 py-2 rounded-full border border-white/20 hover:border-white/50 text-white/85 hover:text-white font-mono text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer"
        >
          Essential Only
        </button>
      </div>
    </aside>
  );
}

