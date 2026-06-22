"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { business } from "@/lib/business";

const navLinks = [
  { href: "/", label: "Hem" },
  { href: "/om-oss", label: "Om oss" },
  { href: "/tjanster", label: "Tjänster" },
  { href: "/galleri", label: "Galleri" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-900/10 bg-[#F8F5F0]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-3">
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2D6A4F] text-lg text-white shadow-md transition group-hover:bg-[#1B4332]"
            aria-hidden
          >
            🐾
          </span>
          <div>
            <p className="text-lg font-bold tracking-tight text-[#1B4332]">
              {business.name}
            </p>
            <p className="hidden text-xs text-emerald-800/70 sm:block">
              {business.tagline}
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Huvudmeny">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-[#2D6A4F] text-white"
                    : "text-[#1B4332] hover:bg-emerald-100"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={business.phoneLink}
            className="text-sm font-semibold text-[#2D6A4F] hover:underline"
          >
            {business.phone}
          </a>
          <a
            href={business.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#D4A574] px-5 py-2.5 text-sm font-semibold text-[#1B4332] shadow-sm transition hover:bg-[#c9955f]"
          >
            Boka tid
          </a>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-emerald-200 p-2 text-[#1B4332] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          <span className="sr-only">Öppna meny</span>
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          className="border-t border-emerald-900/10 bg-[#F8F5F0] px-4 py-4 md:hidden"
          aria-label="Mobilmeny"
        >
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-[#1B4332] hover:bg-emerald-100"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={business.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-full bg-[#D4A574] px-4 py-3 text-center font-semibold text-[#1B4332]"
            >
              Boka tid
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
