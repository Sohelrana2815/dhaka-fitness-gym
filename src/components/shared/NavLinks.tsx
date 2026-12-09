import Link from "next/link";

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  { label: "Trainers", href: "#trainers" },
  { label: "Transformations", href: "#transformations" },
  { label: "Pricing", href: "#pricing" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

interface NavLinksProps {
  mobile?: boolean;
  onLinkClick?: () => void;
}

export default function NavLinks({
  mobile = false,
  onLinkClick,
}: NavLinksProps) {
  if (mobile) {
    return (
      <ul className="flex flex-col space-y-1">
        {NAV_ITEMS.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              onClick={onLinkClick}
              className="block rounded-xs px-3 py-2.5 text-sm font-bold uppercase tracking-wider text-neutral-200 transition-colors hover:bg-white/5 hover:text-[#E61E2A]"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="hidden lg:flex items-center gap-7">
      {NAV_ITEMS.map((item) => (
        <li key={item.label}>
          <Link
            href={item.href}
            className="relative py-1 text-xs font-bold uppercase tracking-[0.14em] text-neutral-200 transition-colors duration-200 hover:text-[#E61E2A] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#E61E2A] after:transition-all after:duration-200 hover:after:w-full"
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}