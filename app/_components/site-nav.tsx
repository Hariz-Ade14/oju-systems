import Image from "next/image";
import Link from "next/link";
import { WAITLIST_HREF } from "./ui";

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Possibilities", href: "/possibilities" },
  { label: "Industries", href: "/industries" },
  { label: "The Seer", href: "/the-seer" },
  { label: "About", href: "/about" },
] as const;

export type NavPage = (typeof NAV_LINKS)[number]["label"];

export function SiteNav({ current }: { current?: NavPage }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-20 items-center justify-between border-b border-white/5 bg-night/85 px-6 backdrop-blur-md md:px-12">
      <Link href="/" aria-label="Oju Systems home" className="shrink-0">
        <Image src="/images/logo.png" alt="Oju" width={48} height={32} preload />
      </Link>

      <nav aria-label="Main" className="hidden lg:block">
        <ul className="flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isCurrent = link.label === current;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`text-[13px] leading-[19.5px] font-medium transition-colors hover:text-brand ${isCurrent ? "text-brand" : "text-ink"}`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="flex items-center gap-6">
        <Link
          href="/possibilities"
          className="hidden text-[13px] leading-[19.5px] font-semibold text-ink transition-colors hover:text-brand sm:block"
        >
          Explore Possibilities
        </Link>
        <Link
          href={WAITLIST_HREF}
          className="rounded-full bg-brand px-6 py-2.5 text-[13px] leading-[19.5px] font-bold text-white shadow-[0_0_10px_#ff65004d] transition hover:bg-brand-hover"
        >
          JOIN THE WAITLIST
        </Link>
      </div>
    </header>
  );
}
