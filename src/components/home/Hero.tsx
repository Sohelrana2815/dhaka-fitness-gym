import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative min-h-[88vh] w-full overflow-hidden bg-[#141414] text-white flex items-center">
      {/* Subtle Gym Background Texture / Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
          alt="Dhaka Fitness Gym training floor background"
          fill
          priority
          className="object-cover object-center opacity-15 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/90 to-[#141414]/60" />
      </div>

      {/* Decorative Geometric Accents (Matching Reference) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Top-left red accent bar */}
        <div className="absolute top-0 left-0 h-3 w-48 bg-[#E61E2A] sm:w-72" />

        {/* Diagonal dark-gray slashes behind athlete */}
        <div className="hidden lg:block absolute -top-20 right-[34%] h-[130%] w-6 -skew-x-[24deg] bg-white/[0.04]" />
        <div className="hidden lg:block absolute -top-20 right-[31%] h-[130%] w-6 -skew-x-[24deg] bg-white/[0.04]" />

        {/* Red geometric block behind athlete's shoulder */}
        <div className="hidden lg:block absolute top-0 right-[22%] h-72 w-24 -skew-x-[24deg] bg-[#E61E2A]" />

        {/* Subtle red radial glow behind subject */}
        <div className="absolute top-1/2 right-[12%] -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-[#E61E2A]/15 blur-[110px]" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-20 pb-16 lg:px-8 lg:py-0">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Typography & CTA */}
          <div className="lg:col-span-6 space-y-6">
            {/* Eyebrow Tag */}
            <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#E61E2A] sm:text-sm">
              {/* Dumbbell / Accent Icon */}
              <svg
                className="h-4 w-4 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z" />
              </svg>
              <span>Dhaka Fitness Gym • Pollibiddut, Savar</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl font-black uppercase leading-[1.06] tracking-tight text-white sm:text-5xl md:text-6xl xl:text-[64px]">
              Great Personality.
              <br />
              Banging Body.
              <br />
              Zero Excuses.
            </h1>

            {/* Subtitle */}
            <p className="max-w-lg text-sm leading-relaxed text-neutral-300 sm:text-base">
              I hit the gym because I think my great personality needs a banging
              body. Train at Olympia Plaza, Amar School Shonglogno,
              Pollibiddut, Savar, Dhaka — connect with us on{" "}
              <a
                href="https://www.facebook.com/dhakafitnessgym/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white underline decoration-[#E61E2A] underline-offset-4 hover:text-[#E61E2A]"
              >
                Facebook
              </a>{" "}
              and{" "}
              <a
                href="https://www.instagram.com/dhakafitnessgym"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white underline decoration-[#E61E2A] underline-offset-4 hover:text-[#E61E2A]"
              >
                Instagram
              </a>
              .
            </p>

            {/* Primary CTA Button */}
            <div className="pt-2">
              <Link
                href="#contact"
                className="group inline-flex items-center gap-2.5 bg-[#E61E2A] px-7 py-4 text-xs font-bold uppercase tracking-wider text-white transition-all duration-200 hover:bg-[#c81621] active:scale-[0.99] sm:text-sm"
              >
                <span>Visit Olympia Plaza, Savar</span>
                <svg
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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

          {/* Right Column: Hero Subject Image */}
          <div className="relative lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative h-[420px] w-full max-w-[540px] sm:h-[520px] lg:h-[620px]">
              <Image
                src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1470&auto=format&fit=crop"
                alt="Dhaka Fitness Gym athlete lifting barbell"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top rounded-sm lg:rounded-none [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)]"
              />

              {/* Small decorative red chevrons (bottom-left of athlete) */}
              <div
                aria-hidden="true"
                className="hidden sm:flex items-center gap-1.5 absolute bottom-8 left-4 text-[#E61E2A]"
              >
                <span className="h-0 w-0 border-y-[5px] border-y-transparent border-r-[8px] border-r-[#E61E2A]" />
                <span className="h-0 w-0 border-y-[6px] border-y-transparent border-r-[10px] border-r-[#E61E2A]" />
                <span className="h-0 w-0 border-y-[7px] border-y-transparent border-r-[12px] border-r-[#E61E2A]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}