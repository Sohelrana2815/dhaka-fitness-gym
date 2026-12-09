// components/layout/TopBar.tsx
import Image from "next/image";
import Link from "next/link";

/* ---------- Business config ---------- */
const BUSINESS = {
  name: "Dhaka Fitness Gym",
  logo: { src: "/images/dhaka-fitness-gym.jpg", size: 120 }, // square image
  phone: "01714-983478",
  phoneHref: "tel:+8801714983478",
  email: "", // add the gym's email here; the item is hidden while empty
  address: "11 Savar Palli Bidyut Bazar Road, Dendabor 1344",
  mapHref:
    "https://www.google.com/maps/place/Dhaka+Fitness+Gym/@23.9229934,90.2605049,17z",
  facebook: "https://www.facebook.com/dhakafitnessgym/",
  instagram: "https://www.instagram.com/dhakafitnessgym",
};

/* ---------- Icons (one component, path data in a map) ---------- */
const ICONS = {
  phone:
    "M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25c1.1.37 2.3.57 3.6.57a1 1 0 011 1V20a1 1 0 01-1 1C10.6 21 3 13.4 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.6a1 1 0 01-.25 1l-2.2 2.2z",
  mail: "M3 5h18a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V6a1 1 0 011-1zm9 7.2L4.5 7v.1L12 12.3 19.5 7.1V7L12 12.2z",
  pin: "M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z",
  facebook:
    "M14 8V6.5c0-.7.3-1 1-1h2V2h-3a4 4 0 00-4 4.2V8H7v3.5h3V22h4v-10.5h2.7L17 8h-3z",
  instagram:
    "M7.8 2h8.4A5.8 5.8 0 0122 7.8v8.4a5.8 5.8 0 01-5.8 5.8H7.8A5.8 5.8 0 012 16.2V7.8A5.8 5.8 0 017.8 2zm0 2A3.8 3.8 0 004 7.8v8.4A3.8 3.8 0 007.8 20h8.4a3.8 3.8 0 003.8-3.8V7.8A3.8 3.8 0 0016.2 4H7.8zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6zm5.25-3.25a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5z",
} as const;

function Icon({ name, className }: { name: keyof typeof ICONS; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

/* ---------- Data ---------- */
const CONTACTS = [
  {
    icon: "phone",
    label: BUSINESS.phone,
    href: BUSINESS.phoneHref,
    visibility: "",
  },
  {
    icon: "mail",
    label: BUSINESS.email,
    href: `mailto:${BUSINESS.email}`,
    visibility: "hidden md:inline-flex",
  },
  {
    icon: "pin",
    label: BUSINESS.address,
    href: BUSINESS.mapHref,
    external: true,
    visibility: "hidden lg:inline-flex",
  },
] as const;

const SOCIALS = [
  { icon: "facebook", label: "Facebook", href: BUSINESS.facebook },
  { icon: "instagram", label: "Instagram", href: BUSINESS.instagram },
] as const;

/* ---------- Top bar ---------- */
export default function TopBar() {
  return (
    <div className="flex h-16 w-full bg-[#1b1e24] text-white lg:h-[72px]">
      {/* Logo block */}
      <Link
        href="/"
        aria-label={`${BUSINESS.name} home`}
        className="flex shrink-0 items-center justify-center bg-[#E61E2A] px-4 sm:px-6 lg:px-10"
      >
        <Image
          src={BUSINESS.logo.src}
          alt={BUSINESS.name}
          width={BUSINESS.logo.size}
          height={BUSINESS.logo.size}
          priority
          className="h-11 w-11 rounded-sm object-cover sm:h-12 sm:w-12 lg:h-14 lg:w-14"
        />
      </Link>

      {/* Contact info (slanted right edge on desktop) */}
      <div className="flex flex-1 items-center gap-6 bg-white pl-4 pr-6 sm:pl-8 lg:gap-8 lg:pr-12 lg:[clip-path:polygon(0_0,100%_0,calc(100%-40px)_100%,0_100%)]">
        {CONTACTS.filter((c) => c.label).map((c) => (
          <a
            key={c.icon}
            href={c.href}
            className={`items-center gap-2 text-sm text-neutral-600 transition-colors hover:text-[#E61E2A] ${
              c.visibility || "inline-flex"
            }`}
            {...("external" in c && { target: "_blank", rel: "noopener noreferrer" })}
          >
            <Icon name={c.icon} className="h-4 w-4 shrink-0 text-[#E61E2A]" />
            <span>{c.label}</span>
          </a>
        ))}
      </div>

      {/* Socials */}
      <div className="hidden items-center gap-5 px-8 sm:flex">
        {SOCIALS.map(({ icon, label, href }) => (
          <a
            key={icon}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="transition-colors hover:text-[#E61E2A]"
          >
            <Icon name={icon} className="h-4 w-4" />
          </a>
        ))}
      </div>
    </div>
  );
}