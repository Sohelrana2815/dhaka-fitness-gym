"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface TransformationStory {
  id: number;
  name: string;
  age: number;
  program: string;
  duration: string;
  beforeWeight: string;
  afterWeight: string;
  bodyFatChange: string;
  beforeImage: string;
  afterImage: string;
  quote: string;
}

const TRANSFORMATIONS: TransformationStory[] = [
  {
    id: 1,
    name: "Rafiul Islam",
    age: 27,
    program: "16-Week Fat Loss & Lean Muscle",
    duration: "16 Weeks",
    beforeWeight: "94 kg",
    afterWeight: "78 kg",
    bodyFatChange: "-11% Body Fat",
    beforeImage:
      "https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=1000&auto=format&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1000&auto=format&fit=crop",
    quote:
      "I struggled with consistency for years. With structured strength sessions and simple daily nutrition targets, I dropped 16 kg and feel stronger than ever.",
  },
  {
    id: 2,
    name: "Sajid Rahman",
    age: 24,
    program: "20-Week Hypertrophy & Bulk",
    duration: "20 Weeks",
    beforeWeight: "61 kg",
    afterWeight: "72 kg",
    bodyFatChange: "+11 kg Lean Mass",
    beforeImage:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000&auto=format&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1000&auto=format&fit=crop",
    quote:
      "Following progressive overload and weekly coach check-ins helped me pack on solid size without guessing what to do in the gym.",
  },
  {
    id: 3,
    name: "Tanvir Chowdhury",
    age: 31,
    program: "12-Week Athletic Shred",
    duration: "12 Weeks",
    beforeWeight: "88 kg",
    afterWeight: "77 kg",
    bodyFatChange: "-9% Body Fat",
    beforeImage:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1000&auto=format&fit=crop",
    quote:
      "Even with a demanding desk job, 4 focused workouts a week completely reshaped my stamina, posture, and physique.",
  },
];

export default function Transformation() {
  const [activeIndex, setActiveIndex] = useState(0);

  const total = TRANSFORMATIONS.length;
  const current = TRANSFORMATIONS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <section
      id="transformations"
      className="relative overflow-hidden bg-[#141414] py-16 sm:py-20 lg:py-28 text-white"
    >
      {/* Decorative Background Diagonal Stripes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="hidden lg:block absolute -top-24 left-[8%] h-[130%] w-20 -skew-x-[24deg] bg-white/[0.02]" />
        <div className="hidden lg:block absolute -top-24 left-[13%] h-[130%] w-8 -skew-x-[24deg] bg-[#E61E2A]/10" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Top Header Row */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E61E2A] sm:text-sm">
              <svg
                className="h-4 w-4 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z" />
              </svg>
              <span>Real Results</span>
            </div>

            <h2 className="text-3xl font-black uppercase tracking-tight text-white sm:text-4xl lg:text-[42px]">
              Member Transformations
            </h2>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center gap-3 self-start sm:self-auto">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous transformation story"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E61E2A] text-white shadow-md transition-transform duration-200 hover:scale-105 active:scale-95"
            >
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
                  d="M17 17L7 7M7 7h9M7 7v9"
                />
              </svg>
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next transformation story"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#1F1F1F] text-white shadow-md transition-all duration-200 hover:border-[#E61E2A] hover:bg-[#E61E2A] hover:scale-105 active:scale-95"
            >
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
            </button>
          </div>
        </div>

        {/* Main Showcase Card */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 items-center gap-8 border border-white/10 bg-[#1B1B1B] p-5 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
          {/* LEFT: Before & After Side-by-Side Image Comparison */}
          <div className="lg:col-span-7">
            <div className="relative grid grid-cols-2 gap-3 sm:gap-5">
              {/* BEFORE CARD */}
              <div className="group relative aspect-[3/4] w-full overflow-hidden bg-neutral-900">
                <Image
                  src={current.beforeImage}
                  alt={`${current.name} before transformation`}
                  fill
                  sizes="(max-width: 1024px) 45vw, 320px"
                  className="object-cover object-top grayscale contrast-110 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

                {/* Top-Left Badge */}
                <span className="absolute top-3 left-3 bg-[#141414]/90 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-neutral-200 border border-white/15">
                  Before
                </span>

                {/* Bottom Weight Tag */}
                <div className="absolute bottom-3 inset-x-3 flex items-center justify-between border-t border-white/15 pt-2">
                  <span className="text-[11px] uppercase tracking-wider text-neutral-400">
                    Start
                  </span>
                  <span className="text-sm font-black text-white sm:text-base">
                    {current.beforeWeight}
                  </span>
                </div>
              </div>

              {/* Center VS / Arrow Divider Badge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border-2 border-[#1B1B1B] bg-[#E61E2A] text-xs font-black uppercase tracking-tighter text-white shadow-lg"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </div>

              {/* AFTER CARD */}
              <div className="group relative aspect-[3/4] w-full overflow-hidden bg-neutral-900 ring-2 ring-[#E61E2A]">
                <Image
                  src={current.afterImage}
                  alt={`${current.name} after ${current.duration} transformation`}
                  fill
                  sizes="(max-width: 1024px) 45vw, 320px"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

                {/* Top-Left Red Badge */}
                <span className="absolute top-3 left-3 bg-[#E61E2A] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
                  After • {current.duration}
                </span>

                {/* Bottom Weight Tag */}
                <div className="absolute bottom-3 inset-x-3 flex items-center justify-between border-t border-white/15 pt-2">
                  <span className="text-[11px] uppercase tracking-wider text-neutral-300">
                    Result
                  </span>
                  <span className="text-sm font-black text-[#E61E2A] sm:text-base">
                    {current.afterWeight}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Member Stats, Story & CTA */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              {/* Program Tag */}
              <span className="inline-block bg-[#E61E2A]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#E61E2A]">
                {current.program}
              </span>

              {/* Member Name & Age */}
              <h3 className="mt-3 text-2xl font-black uppercase tracking-tight text-white sm:text-3xl">
                {current.name}
                <span className="ml-2 text-base font-semibold text-neutral-400">
                  ({current.age} yrs)
                </span>
              </h3>

              {/* 3-Column Metrics Box */}
              <div className="mt-5 grid grid-cols-3 divide-x divide-white/10 border border-white/10 bg-[#141414] py-4 text-center">
                <div className="px-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                    Duration
                  </p>
                  <p className="mt-1 text-base font-black text-white sm:text-lg">
                    {current.duration}
                  </p>
                </div>

                <div className="px-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                    Weight
                  </p>
                  <p className="mt-1 text-base font-black text-white sm:text-lg">
                    {current.beforeWeight} → {current.afterWeight}
                  </p>
                </div>

                <div className="px-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                    Highlight
                  </p>
                  <p className="mt-1 text-sm font-black text-[#E61E2A] sm:text-base">
                    {current.bodyFatChange}
                  </p>
                </div>
              </div>

              {/* Client Quote */}
              <blockquote className="mt-6 border-l-2 border-[#E61E2A] pl-4 text-sm italic leading-relaxed text-neutral-300 sm:text-base">
                &ldquo;{current.quote}&rdquo;
              </blockquote>
            </div>

            {/* Bottom Actions: Story Switcher Dots + CTA */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
              <div className="flex items-center gap-2">
                {TRANSFORMATIONS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View ${item.name}'s transformation`}
                    className={`h-2.5 rounded-full transition-all ${
                      idx === activeIndex
                        ? "w-8 bg-[#E61E2A]"
                        : "w-2.5 bg-white/25 hover:bg-white/50"
                    }`}
                  />
                ))}
              </div>

              <Link
                href="#contact"
                className="group inline-flex items-center gap-2 bg-[#E61E2A] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors duration-200 hover:bg-[#c81621]"
              >
                <span>Start Your Transformation</span>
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
    </section>
  );
}