"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const SLIDES = [
  {
    src: "/images/hero.png",
    alt: "Dhaka Fitness Gym athlete lifting barbell",
    position: "object-[70%_center] lg:object-center",
  },
  // Placeholders: replace with your own files, e.g. "/images/hero-2.png"
  {
    src: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2070&auto=format&fit=crop",
    alt: "Athlete training at Dhaka Fitness Gym",
    position: "object-[65%_top] lg:object-center",
  },
  {
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
    alt: "Dhaka Fitness Gym training floor",
    position: "object-center",
  },
];

const AUTOPLAY_MS = 5000;
const SWIPE_THRESHOLD = 50;

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const count = SLIDES.length;

  const goTo = (i: number) => setIndex((i + count) % count);

  // Autoplay (restarts after every manual change)
  useEffect(() => {
    if (count < 2 || paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [count, paused, index]);

  const onPointerUp = (e: React.PointerEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) > SWIPE_THRESHOLD) goTo(index + (diff < 0 ? 1 : -1));
  };

  return (
    <div
      className="absolute inset-0 touch-pan-y overflow-hidden"
      role="region"
      aria-roledescription="carousel"
      aria-label="Gym highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDown={(e) => (touchStartX.current = e.clientX)}
      onPointerUp={onPointerUp}
      onPointerCancel={() => (touchStartX.current = null)}
    >
      {/* Sliding track */}
      <div
        className="flex h-full transition-transform duration-700 ease-out motion-reduce:transition-none"
        style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}
      >
        {SLIDES.map((slide, i) => (
          <div
            key={slide.src}
            className="relative h-full w-full shrink-0"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            aria-hidden={i !== index}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={i === 0}
              quality={90}
              sizes="100vw"
              draggable={false}
              className={`select-none object-cover ${slide.position}`}
            />
          </div>
        ))}
      </div>

      {/* Controls */}
      {count > 1 && (
        <div className="absolute inset-x-0 bottom-6 z-20 flex items-center justify-center gap-6 px-6 sm:bottom-8 lg:inset-x-auto lg:right-8 lg:justify-end">
          <div className="flex items-center gap-2">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index ? "w-8 bg-[#E61E2A]" : "w-2 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            {[
              { label: "Previous slide", step: -1, d: "M15 5l-7 7 7 7" },
              { label: "Next slide", step: 1, d: "M9 5l7 7-7 7" },
            ].map(({ label, step, d }) => (
              <button
                key={label}
                type="button"
                onClick={() => goTo(index + step)}
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center border border-white/30 text-white transition-colors hover:border-[#E61E2A] hover:bg-[#E61E2A]"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d={d} />
                </svg>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}