"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "/diagnostic-hub", label: "Diagnostic Hub" },
  { href: "/blog", label: "Knowledge Base" },
  { href: "/credentials", label: "Credentials" },
];

/**
 * Header — transparent over the hero, solidifies to a parchment bar once
 * the page scrolls. Mobile nav is a panel that slides in from the right,
 * not a dropdown — toggled by a text label, not a hamburger icon.
 */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        className={`fixed bg-white text-black inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? "bg-parchment/95 shadow-sm backdrop-blur-sm"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
          <Link
            href="/"
            className={`font-display text-lg font-bold tracking-tight transition-colors ${
              scrolled ? "text-forest" : "text-parchment"
            }`}
          >
            Shamba Doc
          </Link>

          {/* Desktop nav */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 sm:flex"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-body text-sm font-medium transition-colors ${
                  scrolled
                    ? "text-ink/70 hover:text-forest"
                    : "text-parchment/80 hover:text-parchment"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/diagnostic-hub"
              className="rounded-sm bg-amber px-4 py-2 font-body text-sm font-semibold text-ink transition-colors hover:bg-amber/90"
            >
              Get a diagnosis
            </Link>
          </nav>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className={`font-body text-sm font-semibold uppercase tracking-wide transition-colors sm:hidden ${
              scrolled ? "text-forest" : "text-parchment"
            }`}
          >
            Menu
          </button>
        </div>
      </header>

      {/* Overlay */}
      <div
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 z-40 bg-ink/50 transition-opacity duration-300 sm:hidden ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Slide-in mobile panel */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`fixed inset-y-0 right-0 z-50 flex w-[82%] max-w-xs flex-col bg-forest px-6 py-6 text-parchment shadow-xl transition-transform duration-300 ease-out sm:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="mb-10 flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-widest text-parchment/50">
            Navigate
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="font-body text-sm font-semibold uppercase tracking-wide text-parchment"
          >
            Close
          </button>
        </div>

        <nav
          aria-label="Mobile primary"
          className="flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-parchment/10 py-4 font-display text-xl font-bold"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/diagnostic-hub"
          onClick={() => setMenuOpen(false)}
          className="mt-8 inline-flex items-center justify-center rounded-sm bg-amber px-6 py-3 font-body text-sm font-semibold text-ink"
        >
          Get a diagnosis
        </Link>

        <p className="mt-auto font-mono text-[11px] text-parchment/40">
          KEPHIS-trained · Molecular &amp; mycology diagnostics
        </p>
      </div>
    </>
  );
}