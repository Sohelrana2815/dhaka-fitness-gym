"use client"
import Image from "next/image";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-white pt-16 sm:pt-20 text-[#141414]"
    >
      {/* Top-Left Subtle Decorative Circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-4 hidden sm:block"
      >
        <div className="h-2 w-2 rounded-full bg-[#E61E2A]" />
        <div className="mt-2 ml-2 h-5 w-5 rounded-full bg-[#E61E2A]/35" />
      </div>

      {/* Main Contact Card Container */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-sm bg-[#F8F8F8] shadow-sm">
          {/* Background Geometric Red & Charcoal Accents on Right */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 lg:block"
          >
            <div className="absolute -top-16 right-28 h-[130%] w-20 -skew-x-[24deg] bg-[#E61E2A]" />
            <div className="absolute -top-16 right-44 h-[130%] w-24 -skew-x-[24deg] bg-neutral-300/70" />
            <div className="absolute inset-0 bg-gradient-to-l from-[#E61E2A]/20 via-transparent to-[#F8F8F8]" />
          </div>

          <div className="relative z-10 grid grid-cols-1 items-end lg:grid-cols-12">
            {/* Left Column: Static Form Fields for Client Sample */}
            <div className="p-6 sm:p-10 lg:col-span-7 lg:p-12">
              <h2 className="text-2xl font-black tracking-tight text-[#141414] sm:text-3xl">
                Get In Touch!
              </h2>

              <form
                onSubmit={(e) => e.preventDefault()}
                className="mt-6 space-y-4"
              >
                {/* Row 1: Your Name & Your Email */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    aria-label="Your Name"
                    className="w-full rounded-xs border border-neutral-200 bg-white px-4 py-3 text-sm text-[#141414] placeholder:text-neutral-400 focus:border-[#E61E2A] focus:outline-none"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    aria-label="Your Email"
                    className="w-full rounded-xs border border-neutral-200 bg-white px-4 py-3 text-sm text-[#141414] placeholder:text-neutral-400 focus:border-[#E61E2A] focus:outline-none"
                  />
                </div>

                {/* Row 2: Phone Number & Select Service */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    aria-label="Phone Number"
                    className="w-full rounded-xs border border-neutral-200 bg-white px-4 py-3 text-sm text-[#141414] placeholder:text-neutral-400 focus:border-[#E61E2A] focus:outline-none"
                  />
                  <select
                    name="service"
                    defaultValue=""
                    aria-label="Select Service"
                    className="w-full rounded-xs border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-500 focus:border-[#E61E2A] focus:text-[#141414] focus:outline-none"
                  >
                    <option value="" disabled>
                      Select Service
                    </option>
                    <option value="personal-training">Personal Training</option>
                    <option value="strength-conditioning">
                      Strength &amp; Conditioning
                    </option>
                    <option value="weight-loss">Weight Loss Program</option>
                    <option value="group-classes">Group Fitness Classes</option>
                  </select>
                </div>

                {/* Row 3: Message / Notes Textarea */}
                <div>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="BMI Activity Factor / Your Message"
                    aria-label="BMI Activity Factor or Message"
                    className="w-full resize-none rounded-xs border border-neutral-200 bg-white px-4 py-3 text-sm text-[#141414] placeholder:text-neutral-400 focus:border-[#E61E2A] focus:outline-none"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-1">
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-2 rounded-xs bg-[#E61E2A] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors duration-200 hover:bg-[#c81621] sm:text-sm"
                  >
                    <span>Send Message</span>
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
                  </button>
                </div>
              </form>
            </div>

            {/* Right Column: Male Gym Athlete Visual */}
            <div className="relative h-[300px] sm:h-[360px] lg:col-span-5 lg:h-[430px]">
              <Image
                src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1200&auto=format&fit=crop"
                alt="Male fitness athlete lifting weights"
                fill
                sizes="(max-width: 1024px) 100vw, 450px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Dark Strip (Email Now / Follow Us / We Accept) */}
      <div className="mt-14 bg-[#181818] text-white border-t border-white/10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
          {/* Email Now */}
          <div className="flex flex-col items-center justify-center py-6 px-4 text-center">
            <span className="text-xs font-medium tracking-wide text-neutral-300">
              Email Now
            </span>
            <span className="mt-1 text-sm font-bold text-white">
              contact@dhakafitnessgym.com
            </span>
          </div>

          {/* Follow Us */}
          <div className="flex flex-col items-center justify-center py-6 px-4 text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-white">
              Follow Us
            </span>
            <div className="mt-2.5 flex items-center gap-3 text-xs text-neutral-300">
              <span className="rounded bg-white/10 px-2.5 py-1">FB</span>
              <span className="rounded bg-white/10 px-2.5 py-1">IG</span>
              <span className="rounded bg-white/10 px-2.5 py-1">YT</span>
              <span className="rounded bg-white/10 px-2.5 py-1">X</span>
            </div>
          </div>

          {/* We Accept */}
          <div className="flex flex-col items-center justify-center py-6 px-4 text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-white">
              We Accept
            </span>
            <div className="mt-2.5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-neutral-200">
              <span className="rounded bg-white/10 px-2.5 py-1">VISA</span>
              <span className="rounded bg-white/10 px-2.5 py-1">MASTER</span>
              <span className="rounded bg-white/10 px-2.5 py-1">AMEX</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}