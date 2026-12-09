"use client";

import { useState } from "react";
import Image from "next/image";

interface Review {
  id: number;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  quote: string;
}

const REVIEWS: Review[] = [
  {
    id: 1,
    name: "Marvin McKinney",
    role: "Gym Member",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
    rating: 5,
    quote:
      "Aenean scelerisque augue consequat. Quisque eget congue velit in cursus leo sodales the turpis euismod quis sapien euismod now.",
  },
  {
    id: 2,
    name: "Janko Luo",
    role: "Strength Client",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
    rating: 5,
    quote:
      "Consistent coaching, clean heavy racks, and real accountability helped me drop body fat and hit new personal records every month.",
  },
  {
    id: 3,
    name: "Tariq Mahmud",
    role: "Fitness Member",
    avatar:
      "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=400&auto=format&fit=crop",
    rating: 5,
    quote:
      "The trainers actually watch your form and guide you step by step. Best training environment I have experienced so far.",
  },
  {
    id: 4,
    name: "Nabil Hossain",
    role: "Transformation Member",
    avatar:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=400&auto=format&fit=crop",
    rating: 5,
    quote:
      "Structured workouts and practical nutrition guidance made sticking to my routine effortless even with a busy work schedule.",
  },
];

export default function ReviewsSection() {
  const [startIndex, setStartIndex] = useState(0);

  const total = REVIEWS.length;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  // Show 3 cards on desktop, 2 on tablet, 1 on mobile
  const visibleReviews = [0, 1, 2].map(
    (offset) => REVIEWS[(startIndex + offset) % total]
  );

  return (
    <section
      id="reviews"
      className="overflow-hidden bg-white py-16 sm:py-20 lg:py-24 text-[#141414]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Top Row: Eyebrow + Heading on Left, Circular Arrows on Right */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E61E2A] sm:text-sm">
              <svg
                className="h-4 w-4 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z" />
              </svg>
              <span>Client Reviews</span>
            </div>

            <h2 className="text-3xl font-black tracking-tight text-[#141414] sm:text-4xl lg:text-[42px]">
              What Our Members Say
            </h2>
          </div>

          {/* Navigation Arrows (Red Prev / Dark Next) */}
          <div className="flex items-center gap-3 self-start sm:self-auto">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous review"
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
              aria-label="Next review"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#141414] text-white shadow-md transition-all duration-200 hover:bg-[#E61E2A] hover:scale-105 active:scale-95"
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

        {/* Review Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visibleReviews.map((review, index) => {
            // Highlight the 3rd visible card in red like the reference
            const isHighlighted = index === 2;

            return (
              <div
                key={`${review.id}-${index}`}
                className={`relative pt-4 ${
                  index === 2 ? "hidden lg:block" : "block"
                }`}
              >
                {/* Top Nameplate Tab */}
                <div className="relative z-10 ml-6 inline-flex items-center gap-3.5 pr-6">
                  <div
                    className={`flex items-center gap-3.5 px-4 py-2.5 shadow-sm ${
                      isHighlighted
                        ? "bg-[#E61E2A] text-white"
                        : "bg-[#EFEFEF] text-[#141414]"
                    }`}
                  >
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-white/80 bg-neutral-300">
                      <Image
                        src={review.avatar}
                        alt={review.name}
                        fill
                        sizes="44px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div>
                      <h3 className="text-sm font-extrabold leading-tight sm:text-base">
                        {review.name}
                      </h3>
                      <p
                        className={`text-xs ${
                          isHighlighted ? "text-white/85" : "text-neutral-500"
                        }`}
                      >
                        {review.role}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="-mt-3 bg-[#F5F5F5] px-7 pt-10 pb-8 text-center shadow-xs">
                  {/* Star Rating */}
                  <div
                    className="mb-4 flex items-center justify-center gap-1 text-[#FBBF24]"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, starIdx) => (
                      <svg
                        key={starIdx}
                        className="h-4 w-4 fill-current"
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>

                  {/* Review Quote */}
                  <p className="text-sm italic leading-relaxed text-neutral-600">
                    {review.quote}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}