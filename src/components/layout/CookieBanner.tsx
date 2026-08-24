"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("voyageer-cookie-accepted");
    if (!accepted) {
      setTimeout(() => setShow(true), 1500);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("voyageer-cookie-accepted", "true");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 z-[90] rounded-2xl p-3 shadow-2xl sm:p-4 md:bottom-0 md:left-0 md:right-0 md:rounded-none"
      style={{ background: "var(--dark)" }}
    >
      <div className="container-max flex items-center justify-between gap-3">
        <p className="min-w-0 text-xs leading-snug text-white/80 sm:text-sm">
          <span className="sm:hidden">We use cookies. </span>
          <span className="hidden sm:inline">We use cookies to improve your experience. By continuing to browse, you agree to our use of cookies. </span>
          <Link href="/policies/cookie" className="underline hover:text-white">
            Cookie Policy
          </Link>
        </p>
        <button
          onClick={handleAccept}
          className="shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition-all hover:scale-105 sm:px-6 sm:py-2.5 sm:text-sm"
          style={{ background: "var(--accent)", color: "var(--dark)" }}
        >
          Got it
        </button>
      </div>
    </div>
  );
}
