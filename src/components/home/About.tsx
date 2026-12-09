"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function AboutSection() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-28 text-[#141414]"
    >
      {/* Subtle Top-Left Decorative Arm Outline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 -left-6 hidden md:block opacity-[0.04]"
      >
        <svg className="h-56 w-56" viewBox="0 0 100 100" fill="currentColor">
          <path d="M72 22c-6 0-11 4-13 9l-5 12c-5-2-11-2-16 1-7 4-11 12-9 20 2 9 10 15 19 15h24c9 0 16-7 16-16V38c0-9-7-16-16-16z" />
        </svg>
      </div>

      {/* Bottom-Right Outline "FITNESS" Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-2 right-2 sm:right-6 lg:right-10 leading-none font-black uppercase tracking-tighter text-[64px] sm:text-[105px] lg:text-[135px] text-transparent [-webkit-text-stroke:1.5px_rgba(20,20,20,0.06)]"
      >
        FITNESS
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT COLUMN: Hexagon Backdrop + Male Athlete + Circular Badge */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[440px] sm:max-w-[500px] aspect-[4/4.3] flex items-end justify-center">
              {/* Red-Outlined Light Pink Hexagon Frame */}
              <div
                aria-hidden="true"
                className="absolute inset-x-6 bottom-2 top-8 bg-[#E61E2A] p-[3px]"
                style={{
                  clipPath:
                    "polygon(18% 0%, 82% 0%, 100% 50%, 82% 100%, 18% 100%, 0% 50%)",
                }}
              >
                <div
                  className="h-full w-full bg-[#FFF2F2]"
                  style={{
                    clipPath:
                      "polygon(18% 0%, 82% 0%, 100% 50%, 82% 100%, 18% 100%, 0% 50%)",
                  }}
                />
              </div>

              {/* Decorative Red Corner Chevrons / Lines */}
              <div
                aria-hidden="true"
                className="absolute left-3 bottom-12 h-16 w-16 border-b-[3px] border-l-[3px] border-[#E61E2A] -rotate-12"
              />
              <div
                aria-hidden="true"
                className="absolute right-3 top-1/2 -translate-y-1/2 h-20 w-10 border-t-[3px] border-r-[3px] border-[#E61E2A] skew-y-12"
              />

              {/* Circular Top-Right Bicep Flex Emblem */}
              <div className="absolute top-6 right-4 sm:right-6 z-20 flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full border border-neutral-200 bg-white shadow-md">
                <div className="relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full border-2 border-[#E61E2A]/30">
                  <svg
                    className="h-9 w-9 sm:h-10 sm:w-10 text-[#141414]"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M16.5 4c-1.4 0-2.6.8-3.2 2l-1.4 3c-1.2-.5-2.6-.5-3.8.2-1.8 1-2.7 3.1-2.2 5.1.5 2.2 2.5 3.7 4.8 3.7h5.8c2.2 0 4-1.8 4-4V8c0-2.2-1.8-4-4-4zm-4.2 8.5c.8 0 1.5.7 1.5 1.5s-.7 1.5-1.5 1.5-1.5-.7-1.5-1.5.7-1.5 1.5-1.5z" />
                  </svg>
                  <span className="absolute -left-1 h-8 w-1 rounded-full bg-[#E61E2A]" />
                </div>
              </div>

              {/* Male Bodybuilder Image (Replace with your transparent PNG later) */}
              <div className="relative z-10 h-[92%] w-[86%] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1470&auto=format&fit=crop"
                  alt="Dhaka Fitness Gym athlete training with dumbbells"
                  fill
                  sizes="(max-width: 768px) 90vw, (max-width: 1024px) 60vw, 45vw"
                  className="object-cover object-top [clip-path:polygon(16%_0%,84%_0%,100%_48%,84%_100%,16%_100%,0%_48%)]"
                />
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Heading, Description, Features + Video Card, CTA */}
          <div className="lg:col-span-6 space-y-6">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#E61E2A] sm:text-sm">
              <svg
                className="h-4 w-4 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z" />
              </svg>
              <span>About Dhaka Fitness Gym</span>
            </div>

            {/* Section Title */}
            <h2 className="text-3xl font-black leading-[1.15] tracking-tight text-[#141414] sm:text-4xl lg:text-[42px]">
              Savar&apos;s Dedicated Hub For Strength, Discipline &amp; Results
            </h2>

            {/* Intro Paragraph */}
            <p className="text-sm leading-relaxed text-neutral-600 sm:text-base">
              Located at Olympia Plaza, Amar School Shonglogno, Pollibiddut,
              Savar, Dhaka Fitness Gym is built for members who want real
              physical transformation in a focused, high-energy environment.
              Whether you&apos;re building lean muscle, shedding fat, or
              leveling up your daily fitness, our floor gives you the tools and
              guidance to stay consistent.
            </p>

            {/* Middle Split: Two Feature Items (Left) + Video Thumbnail Card (Right) */}
            <div className="grid grid-cols-1 items-center gap-6 pt-2 sm:grid-cols-12">
              {/* Feature List */}
              <div className="sm:col-span-7 space-y-5">
                {/* Feature 1 */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[#FFF2F2] text-[#E61E2A]">
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-[#141414] sm:text-lg">
                      Hands-On Floor Coaching
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-500 sm:text-sm">
                      Structured workout routines and form guidance built around
                      your personal body goals.
                    </p>
                  </div>
                </div>

                {/* Feature 2 */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[#FFF2F2] text-[#E61E2A]">
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-[#141414] sm:text-lg">
                      Prime Pollibiddut Location
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-500 sm:text-sm">
                      Conveniently located at Olympia Plaza, Amar School
                      Shonglogno in Savar, Dhaka.
                    </p>
                  </div>
                </div>
              </div>

              {/* Video Preview Thumbnail (Male-only gym image + Play button) */}
              <div className="sm:col-span-5">
                <button
                  type="button"
                  onClick={() => setIsVideoOpen(true)}
                  aria-label="Play Dhaka Fitness Gym training preview video"
                  className="group relative block h-44 w-full sm:h-48 overflow-hidden rounded-sm bg-neutral-900 shadow-md focus:outline-none focus:ring-2 focus:ring-[#E61E2A] focus:ring-offset-2"
                >
                  <Image
                    src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1470&auto=format&fit=crop"
                    alt="Male athlete lifting weights at Dhaka Fitness Gym"
                    fill
                    sizes="(max-width: 640px) 100vw, 240px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/35 transition-colors group-hover:bg-black/45" />

                  {/* Play Button */}
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black/75 text-white ring-4 ring-white/25 transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#E61E2A]">
                      <svg
                        className="ml-0.5 h-5 w-5 fill-current"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </span>
                </button>
              </div>
            </div>

            {/* Bottom CTA Button */}
            <div className="pt-2">
              <Link
                href="#contact"
                className="group inline-flex items-center gap-2.5 bg-[#E61E2A] px-7 py-4 text-xs font-bold uppercase tracking-wider text-white transition-all duration-200 hover:bg-[#c81621] active:scale-[0.99] sm:text-sm"
              >
                <span>Join Dhaka Fitness Gym</span>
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
        </div>
      </div>

      {/* Responsive Video Modal (Replace iframe/video source with your actual video later) */}
      {isVideoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Dhaka Fitness Gym training video"
          onClick={() => setIsVideoOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-md bg-black shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setIsVideoOpen(false)}
              aria-label="Close video"
              className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white hover:bg-[#E61E2A] transition-colors"
            >
              ✕
            </button>
            <div className="aspect-video w-full">
              {/* Replace with your local <video src="/videos/promo.mp4" controls autoPlay /> or YouTube embed */}
              <video
                className="h-full w-full object-cover"
                controls
                autoPlay
                playsInline
                poster="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1470&auto=format&fit=crop"
              >
                <source
                  src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}