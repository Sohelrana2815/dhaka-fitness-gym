"use client";

import { useState } from "react";
import Link from "next/link";
import NavLinks from "./NavLinks";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav
      aria-label="Primary Navigation"
      className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#141414]/95 text-white backdrop-blur-md"
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo with Red Accent Badge */}
        <Link
          href="#"
          onClick={closeMenu}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span className="flex h-10 w-10 items-center justify-center bg-[#E61E2A] text-white transition-transform duration-200 group-hover:scale-105">
            <svg
              className="h-5 w-5 fill-current"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z" />
            </svg>
          </span>
          <div className="leading-none">
            <span className="block text-lg font-black uppercase tracking-tight text-white sm:text-xl">
              Dhaka <span className="text-[#E61E2A]">Fitness</span>
            </span>
            <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-[0.22em] text-neutral-400">
              Gym • Savar
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <NavLinks />

        {/* Right Side: Desktop CTA + Mobile Hamburger Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 bg-[#E61E2A] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors duration-200 hover:bg-[#c81621]"
          >
            <span>Join Now</span>
            <svg
              className="h-3.5 w-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7 17L17 7M17 7H8M17 7v9"
              />
            </svg>
          </Link>

          {/* Hamburger Button (Mobile & Tablet) */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xs border border-white/15 bg-white/5 text-white transition-colors hover:border-[#E61E2A] hover:bg-[#E61E2A] lg:hidden"
          >
            {isMenuOpen ? (
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile / Tablet Drawer */}
      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-white/10 bg-[#181818] px-4 pt-3 pb-6 lg:hidden"
        >
          <NavLinks mobile onLinkClick={closeMenu} />

          <div className="mt-4 border-t border-white/10 pt-4">
            <Link
              href="#contact"
              onClick={closeMenu}
              className="flex w-full items-center justify-center gap-2 bg-[#E61E2A] px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#c81621]"
            >
              <span>Join Dhaka Fitness Gym</span>
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7 17L17 7M17 7H8M17 7v9"
                />
              </svg>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}