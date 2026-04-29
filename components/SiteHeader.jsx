"use client";

import { useState } from "react";
import Link from "next/link";

const navItems = [
  { href: "#home", label: "Home" },
  { href: "#stats", label: "Stats" },
  { href: "#clients", label: "Clients" },
  { href: "#programs", label: "Accredian Edge" },
  { href: "#catFramework", label: "CAT Framework" },
  { href: "#faqs", label: "FAQs" },
  { href: "#testimonials", label: "Testimonials" },
];

export default function SiteHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-white/90 backdrop-blur">
      <div className="section-shell flex min-h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">

          <div className="flex flex-col gap-0">
            <p className="text-2xl font-bold text-primary tracking-tight">accredian</p>
            <p className="text-[10px] text-muted tracking-tight">credentials that matter</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-foreground transition hover:bg-surface-alt"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 lg:gap-4">
          <button
            onClick={() => window.dispatchEvent(new Event('open-contact-modal'))}
            className="hidden sm:inline-flex rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:bg-primary-dark"
          >
            Enquire Now
          </button>

          <button
            className="lg:hidden flex items-center justify-center p-2 text-foreground rounded-lg hover:bg-surface-alt transition"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-border/70 shadow-lg py-4 px-4 flex flex-col gap-4 animate-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block rounded-lg px-4 py-3 text-base font-medium text-foreground hover:bg-surface-alt"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="pt-4">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                window.dispatchEvent(new Event('open-contact-modal'));
              }}
              className="flex w-full justify-center rounded-xl bg-primary px-5 py-3 text-base font-semibold text-white shadow-lg shadow-primary/20 transition hover:bg-primary-dark"
            >
              Enquire Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
