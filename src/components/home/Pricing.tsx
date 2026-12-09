import Link from "next/link";

interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  price: string;
  period: string;
  featured?: boolean;
  badge?: string;
  features: string[];
}

const PRICING_PLANS: PricingPlan[] = [
  {
    id: "monthly",
    name: "Monthly Starter",
    tagline: "Essential gym floor access for beginners",
    price: "৳1,500",
    period: "/ Month",
    features: [
      "Full Gym & Cardio Floor Access",
      "Locker & Washroom Facilities",
      "1 Initial Fitness Assessment",
      "General Floor Trainer Guidance",
    ],
  },
  {
    id: "quarterly",
    name: "3-Month Transformation",
    tagline: "Most chosen for steady muscle & fat loss",
    price: "৳4,000",
    period: "/ 3 Months",
    featured: true,
    badge: "Most Popular",
    features: [
      "Unlimited Gym & Cardio Access",
      "Custom Workout Routine Plan",
      "2 Personal Training Sessions",
      "Basic Diet & Nutrition Guideline",
      "Monthly Body Progress Checkup",
    ],
  },
  {
    id: "half-yearly",
    name: "6-Month Pro",
    tagline: "Dedicated coaching for serious physique goals",
    price: "৳7,500",
    period: "/ 6 Months",
    features: [
      "Unlimited Gym & Cardio Access",
      "4 Personal Training Sessions",
      "Tailored Diet & Supplement Plan",
      "Priority Floor Trainer Support",
      "Free Admission Fee Waiver",
    ],
  },
  {
    id: "annual",
    name: "Annual VIP Pass",
    tagline: "Best value for committed year-round athletes",
    price: "৳13,500",
    period: "/ Year",
    features: [
      "All 6-Month Pro Benefits Included",
      "Save ৳4,500 vs Monthly Billing",
      "8 Personal Training Sessions",
      "Dhaka Fitness Gym T-Shirt & Shaker",
      "Membership Freeze Up to 30 Days",
    ],
  },
];

export default function PricingSection() {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-[#141414] py-16 sm:py-20 lg:py-28 text-white"
    >
      {/* Subtle Top-Right Red Diagonal Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[10%] h-96 w-28 -skew-x-[24deg] bg-[#E61E2A]/10"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center space-y-3">
          <div className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E61E2A] sm:text-sm">
            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z" />
            </svg>
            <span>Membership Packages</span>
            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z" />
            </svg>
          </div>

          <h2 className="text-3xl font-black uppercase tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Choose Your Membership Plan
          </h2>

          <p className="text-sm text-neutral-400 sm:text-base">
            Affordable packages at Dhaka Fitness Gym, Pollibiddut, Savar.
            Upgrade or customize your training package anytime.
          </p>
        </div>

        {/* 4-Plan Responsive Grid (1 col mobile -> 2 col tablet -> 4 col desktop) */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRICING_PLANS.map((plan) => {
            const isFeatured = Boolean(plan.featured);

            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between p-7 transition-transform duration-300 hover:-translate-y-1.5 ${
                  isFeatured
                    ? "bg-[#1E1E1E] border-2 border-[#E61E2A] shadow-2xl shadow-[#E61E2A]/10"
                    : "bg-[#1B1B1B] border border-white/10"
                }`}
              >
                {/* Top Featured Ribbon */}
                {plan.badge && (
                  <span className="absolute -top-3.5 right-6 bg-[#E61E2A] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    {plan.badge}
                  </span>
                )}

                <div>
                  {/* Plan Title & Tagline */}
                  <h3 className="text-xl font-extrabold uppercase tracking-tight text-white">
                    {plan.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-neutral-400">
                    {plan.tagline}
                  </p>

                  {/* Price */}
                  <div className="my-6 border-y border-white/10 py-5 flex items-baseline gap-1.5">
                    <span className="text-3xl font-black tracking-tight text-white sm:text-[38px]">
                      {plan.price}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      {plan.period}
                    </span>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-3.5 text-sm text-neutral-300">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <svg
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#E61E2A]"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2.8}
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <div className="mt-8 pt-2">
                  <Link
                    href="#contact"
                    className={`group flex w-full items-center justify-center gap-2 px-5 py-3.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                      isFeatured
                        ? "bg-[#E61E2A] text-white hover:bg-[#c81621]"
                        : "bg-white/10 text-white hover:bg-[#E61E2A]"
                    }`}
                  >
                    <span>Join Now</span>
                    <svg
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
            );
          })}
        </div>
      </div>
    </section>
  );
}