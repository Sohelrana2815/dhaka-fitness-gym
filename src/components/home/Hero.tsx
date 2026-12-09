import Link from "next/link";
import HeroSlider from "./HeroSlider";

export default function HeroSection() {
  return (
    <section className="relative flex min-h-[620px] w-full items-center overflow-hidden bg-[#141414] text-white md:min-h-[88vh]">
      {/* Sliding background images */}
      <HeroSlider />

      {/* Readability overlay: bottom-up on mobile, left-to-right on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#141414] via-[#141414]/75 to-[#141414]/30 lg:bg-gradient-to-r lg:from-[#141414]/95 lg:via-[#141414]/65 lg:to-transparent"
      />

      {/* Decorative accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
      >
        <div className="absolute left-0 top-0 h-3 w-48 bg-[#E61E2A] sm:w-72" />
        <div className="absolute -top-20 right-[34%] hidden h-[130%] w-6 -skew-x-[24deg] bg-white/[0.06] lg:block" />
        <div className="absolute -top-20 right-[31%] hidden h-[130%] w-6 -skew-x-[24deg] bg-white/[0.06] lg:block" />
        <div className="absolute right-[22%] top-0 hidden h-72 w-24 -skew-x-[24deg] bg-[#E61E2A] lg:block" />
      </div>

      {/* Content (pointer-events-none lets swipes reach the slider) */}
      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-7xl px-6 pb-24 pt-20 lg:px-8 lg:py-0">
        <div className="pointer-events-auto max-w-2xl space-y-6">
          {/* Eyebrow Tag */}
          <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#E61E2A] sm:text-sm">
            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z" />
            </svg>
            <span>Dhaka Fitness Gym • Pollibiddut, Savar</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl font-black uppercase leading-[1.06] tracking-tight text-white drop-shadow-lg sm:text-5xl md:text-6xl xl:text-[64px]">
            Great Personality.
            <br />
            Banging Body.
            <br />
            Zero Excuses.
          </h1>

          {/* Subtitle */}
          <p className="max-w-lg text-sm leading-relaxed text-neutral-200 sm:text-base">
            I hit the gym because I think my great personality needs a banging
            body. Train at Olympia Plaza, Amar School Shonglogno, Pollibiddut,
            Savar, Dhaka — connect with us on{" "}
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
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}