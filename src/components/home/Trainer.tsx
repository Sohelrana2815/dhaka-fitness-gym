"use client";

import { useState } from "react";
import Image from "next/image";

interface Trainer {
  id: number;
  name: string;
  role: string;
  image: string;
}

const TRAINERS: Trainer[] = [
  {
    id: 1,
    name: "Ariful Hasan",
    role: "Strength & Conditioning Coach",
    image:
      "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Shikhon Islam",
    role: "Fitness Trainer",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Tanvir Ahmed",
    role: "Bodybuilding Specialist",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Mahmudul Karim",
    role: "CrossFit & HIIT Coach",
    image:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1000&auto=format&fit=crop",
  },
];

export default function TrainerSection() {
  const [activeIndex, setActiveIndex] = useState(1);

  const total = TRAINERS.length;
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const handlePrev = () => setActiveIndex(prevIndex);
  const handleNext = () => setActiveIndex(nextIndex);

  const prevTrainer = TRAINERS[prevIndex];
  const currentTrainer = TRAINERS[activeIndex];
  const nextTrainer = TRAINERS[nextIndex];

  return (
    <section
      id="trainers"
      className="relative overflow-hidden bg-[#F7F7F7] py-16 sm:py-20 lg:py-28 text-[#141414]"
    >
      {/* Subtle Top-Left Gym Sketch Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-4 left-2 hidden md:block opacity-[0.06]"
      >
        <svg className="h-64 w-64" viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="2.5">
          <line x1="12" y1="26" x2="108" y2="42" />
          <rect x="18" y="14" width="6" height="26" rx="2" />
          <rect x="96" y="28" width="6" height="26" rx="2" />
          <path d="M35 95 L55 58 L78 65 L65 102" />
          <circle cx="62" cy="45" r="8" />
        </svg>
      </div>

      {/* Subtle Top-Right Dumbbell Sketch Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-6 right-4 hidden md:block opacity-[0.06]"
      >
        <svg className="h-44 w-44" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5">
          <line x1="25" y1="65" x2="75" y2="35" />
          <rect x="16" y="52" width="10" height="26" rx="3" transform="rotate(-30 21 65)" />
          <rect x="74" y="22" width="10" height="26" rx="3" transform="rotate(-30 79 35)" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center space-y-3">
          <div className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E61E2A] sm:text-sm">
            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z" />
            </svg>
            <span>Our Trainer</span>
            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z" />
            </svg>
          </div>

          <h2 className="text-3xl font-black tracking-tight text-[#141414] sm:text-4xl lg:text-[42px]">
            Meet Our Skilled Trainer
          </h2>
        </div>

        {/* 3-Card Perspective Carousel */}
        <div className="mt-12 sm:mt-16 flex items-center justify-center gap-4 sm:gap-6 lg:gap-8">
          {/* LEFT CARD (Angled inward on md+) */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label={`View ${prevTrainer.name}`}
            className="hidden md:block group relative h-[340px] lg:h-[380px] w-[220px] lg:w-[270px] shrink-0 overflow-hidden bg-neutral-900 shadow-lg transition-all duration-300 hover:brightness-110 focus:outline-none"
            style={{
              clipPath: "polygon(0% 0%, 100% 7%, 100% 93%, 0% 100%)",
            }}
          >
            <Image
              src={prevTrainer.image}
              alt={prevTrainer.name}
              fill
              sizes="270px"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/25 transition-opacity group-hover:bg-black/10" />
          </button>

          {/* PREVIOUS BUTTON */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous trainer"
            className="z-20 flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-[#E61E2A] text-white shadow-md ring-4 ring-[#E61E2A]/20 transition-transform duration-200 hover:scale-110 active:scale-95"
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

          {/* CENTER ACTIVE CARD */}
          <div className="relative h-[400px] sm:h-[430px] w-full max-w-[330px] sm:max-w-[360px] shrink-0 overflow-hidden bg-neutral-900 shadow-xl">
            <Image
              src={currentTrainer.image}
              alt={currentTrainer.name}
              fill
              sizes="(max-width: 640px) 90vw, 360px"
              className="object-cover object-top transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

            {/* Floating Red Nameplate */}
            <div className="absolute bottom-5 inset-x-5 bg-[#E61E2A] px-5 py-4 text-center text-white shadow-lg">
              <h3 className="text-lg font-extrabold tracking-tight sm:text-xl">
                {currentTrainer.name}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-white/90 sm:text-sm">
                {currentTrainer.role}
              </p>
            </div>
          </div>

          {/* NEXT BUTTON */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next trainer"
            className="z-20 flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-[#141414] text-white shadow-md transition-all duration-200 hover:bg-[#E61E2A] hover:scale-110 active:scale-95"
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

          {/* RIGHT CARD (Angled inward on md+) */}
          <button
            type="button"
            onClick={handleNext}
            aria-label={`View ${nextTrainer.name}`}
            className="hidden md:block group relative h-[340px] lg:h-[380px] w-[220px] lg:w-[270px] shrink-0 overflow-hidden bg-neutral-900 shadow-lg transition-all duration-300 hover:brightness-110 focus:outline-none"
            style={{
              clipPath: "polygon(0% 7%, 100% 0%, 100% 100%, 0% 93%)",
            }}
          >
            <Image
              src={nextTrainer.image}
              alt={nextTrainer.name}
              fill
              sizes="270px"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/25 transition-opacity group-hover:bg-black/10" />
          </button>
        </div>

        {/* Mobile Dot Indicators */}
        <div className="mt-6 flex justify-center gap-2 md:hidden">
          {TRAINERS.map((trainer, idx) => (
            <button
              key={trainer.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Select ${trainer.name}`}
              className={`h-2.5 rounded-full transition-all ${
                idx === activeIndex
                  ? "w-7 bg-[#E61E2A]"
                  : "w-2.5 bg-neutral-300 hover:bg-neutral-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}