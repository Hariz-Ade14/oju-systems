import Image from "next/image";
import { NAV_LINKS } from "./nav-links";
import { SmartLink } from "./ui";

// TODO: replace with the real social profile URLs.
const SOCIAL_LINKS = [
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "X / Twitter", href: "#" },
  { label: "YouTube", href: "#" },
];

const linkClass =
  "font-display text-sm leading-5 font-medium text-ink/70 transition-colors hover:text-brand";
const columnHeadingClass = "font-mono text-[10px] leading-[15px] tracking-[0.1em] text-white/40 uppercase";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/5 bg-graphite px-6 py-16 md:p-20">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[9fr_4fr_4fr_9fr]">
          <div className="flex flex-col gap-6">
            <Image src="/images/logo.png" alt="Oju" width={64} height={40} />
            <p className="pb-2 font-display text-[32px] leading-12 font-extrabold tracking-[-0.025em] text-ink">
              NOW YOU CAN SEE
            </p>
            <a
              href="mailto:hello@ojusystems.com"
              className="font-display text-base leading-6 font-medium text-brand hover:underline"
            >
              hello@ojusystems.com
            </a>
          </div>

          <FooterColumn heading="Navigation" links={NAV_LINKS} />
          <FooterColumn heading="Social" links={SOCIAL_LINKS} />

          <div className="flex flex-col gap-[30.75px]">
            <p className={columnHeadingClass}>Location</p>
            <address className="font-display text-sm leading-[22.75px] text-ink/70 not-italic">
              Lagos, Nigeria
              <br />
              Global South Operations
              <br />
              Unlocking future-tech capacity.
            </address>
          </div>
        </div>

        <div className="flex flex-col gap-6 border-t border-white/5 pt-12 font-mono text-[11px] leading-[16.5px] tracking-[0.1em] text-white/30 uppercase sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Oju Systems. All rights reserved.</p>
          <div className="flex gap-8">
            {/* TODO: point these at the real policy pages once they exist. */}
            <a href="#" className="transition-colors hover:text-white/60">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors hover:text-white/60">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  heading,
  links,
}: {
  heading: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <nav aria-label={heading} className="flex flex-col gap-8">
      <p className={columnHeadingClass}>{heading}</p>
      <ul className="flex flex-col gap-4">
        {links.map((link) => (
          <li key={link.label}>
            <SmartLink href={link.href} className={linkClass}>
              {link.label}
            </SmartLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
