import Link from "next/link";
import { NAV_ITEMS } from "./NavLinks";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#111111] text-white mt-20">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand & Motto */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="#" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center bg-[#E61E2A] text-white">
                <svg
                  className="h-5 w-5 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z" />
                </svg>
              </span>
              <span className="text-xl font-black uppercase tracking-tight text-white">
                Dhaka <span className="text-[#E61E2A]">Fitness</span> Gym
              </span>
            </Link>

            <p className="text-sm leading-relaxed text-neutral-400">
              &ldquo;I hit the gym because I think my great personality needs a
              banging body.&rdquo; Train harder, stay consistent, and build real
              strength in Savar.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.facebook.com/dhakafitnessgym/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dhaka Fitness Gym on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-xs border border-white/15 bg-white/5 text-xs font-bold text-white transition-colors hover:border-[#E61E2A] hover:bg-[#E61E2A]"
              >
                FB
              </a>
              <a
                href="https://www.instagram.com/dhakafitnessgym"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dhaka Fitness Gym on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-xs border border-white/15 bg-white/5 text-xs font-bold text-white transition-colors hover:border-[#E61E2A] hover:bg-[#E61E2A]"
              >
                IG
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#E61E2A]"
                  >
                    <span className="h-1.5 w-1.5 bg-[#E61E2A]" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Training Hours */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
              Gym Hours
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              <li>
                <span className="block font-semibold text-neutral-200">
                  Saturday – Thursday
                </span>
                <span>6:00 AM – 11:00 PM</span>
              </li>
              <li>
                <span className="block font-semibold text-neutral-200">
                  Friday
                </span>
                <span>3:00 PM – 10:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Location & Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
              Visit Our Gym
            </h3>
            <div className="space-y-3 text-sm text-neutral-400">
              <p className="leading-relaxed">
                <strong className="block text-neutral-200">Address:</strong>
                Olympia Plaza, Amar School Shonglogno, Pollibiddut, Savar,
                Dhaka
              </p>
              <p>
                <strong className="block text-neutral-200">Email:</strong>
                contact@dhakafitnessgym.com
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="border-t border-white/10 bg-[#0B0B0B] py-5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 text-xs text-neutral-400 sm:flex-row lg:px-8">
          <p>
            © 2026 Dhaka Fitness Gym. All rights reserved.
          </p>
          <p>Pollibiddut, Savar, Dhaka, Bangladesh</p>
        </div>
      </div>
    </footer>
  );
}