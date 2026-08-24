"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { ShoppingBag, Menu, X, Search, User } from "lucide-react";
import { useCartStore } from "@/lib/store";
import {
  getSession,
  SESSION_CHANGE_EVENT,
  type AuthSession,
} from "@/lib/auth/session";
import { navLinks, categories } from "@/config/site";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [session, setSession] = useState<AuthSession | null>(null);
  const items = useCartStore((s) => s.items);
  const openCart = useCartStore((s) => s.openCart);

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const syncSession = () => setSession(getSession());
    syncSession();

    window.addEventListener("storage", syncSession);
    window.addEventListener(SESSION_CHANGE_EVENT, syncSession);
    return () => {
      window.removeEventListener("storage", syncSession);
      window.removeEventListener(SESSION_CHANGE_EVENT, syncSession);
    };
  }, []);

  const accountHref = session ? "/account" : "/auth/login";
  const accountLabel = session ? "My account" : "Sign in / My account";

  return (
    <>
      <header
        className="sticky top-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(250, 248, 243, 0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid var(--border)" : "none",
        }}
      >
        <div className="container-max flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-8">
            <button
              className="md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <Link href="/" className="text-2xl font-bold tracking-tight" style={{ fontFamily: "var(--font-familjen-grotesk)", color: "var(--primary)" }}>
              Voyageer
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium hover:opacity-70 transition-opacity"
                style={{ color: "var(--text)" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button aria-label="Search" className="hidden md:block">
              <Search size={20} style={{ color: "var(--text)" }} />
            </button>
            <Link
              href={accountHref}
              className="hidden md:inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-semibold transition-colors hover:bg-white"
              style={{ borderColor: "var(--border)", color: "var(--primary)" }}
            >
              <User size={16} aria-hidden="true" />
              {accountLabel}
            </Link>
            <button
              onClick={openCart}
              className="relative"
              aria-label="Cart"
            >
              <ShoppingBag size={22} style={{ color: "var(--text)" }} />
              {itemCount > 0 && (
                <span
                  className="absolute -top-2 -right-2 text-xs text-white rounded-full w-5 h-5 flex items-center justify-center font-bold"
                  style={{ background: "var(--accent)" }}
                >
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div
            className="md:hidden border-t"
            style={{ background: "var(--surface)", borderColor: "var(--border)" }}
          >
            <nav className="flex flex-col px-6 py-4 gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-medium py-2"
                  style={{ color: "var(--text)" }}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href={accountHref}
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center gap-2 border-t pt-3 text-sm font-semibold"
                style={{ color: "var(--primary)", borderColor: "var(--border)" }}
              >
                <User size={16} aria-hidden="true" />
                {accountLabel}
              </Link>
              <div className="border-t pt-3 mt-2" style={{ borderColor: "var(--border)" }}>
                <p className="text-xs uppercase tracking-wide mb-2" style={{ color: "var(--text-muted)" }}>Categories</p>
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/shop?category=${cat.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="text-sm py-1.5 block"
                    style={{ color: "var(--text)" }}
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
