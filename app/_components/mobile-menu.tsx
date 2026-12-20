"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { NAV_LINKS, type NavPage } from "./nav-links";
import { WAITLIST_HREF } from "./ui";

/** Hamburger toggle and slide-down navigation panel for screens below the `lg` breakpoint. */
export function MobileMenu({ current }: { current?: NavPage }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // While open: lock page scroll, close on Escape, and close if the viewport grows to desktop.
  useEffect(() => {
    if (!open) return;

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpoint);
    return () => {
      root.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
        className="relative flex size-10 items-center justify-center rounded-full border border-white/10 text-ink transition-colors hover:border-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <span aria-hidden className="relative block h-3.5 w-[18px]">
          <span
            className={`absolute left-0 h-0.5 w-full rounded-full bg-current transition-transform duration-300 motion-reduce:transition-none ${open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"}`}
          />
          <span
            className={`absolute top-1/2 left-0 h-0.5 w-full -translate-y-1/2 rounded-full bg-current transition-opacity duration-200 motion-reduce:transition-none ${open ? "opacity-0" : "opacity-100"}`}
          />
          <span
            className={`absolute left-0 h-0.5 w-full rounded-full bg-current transition-transform duration-300 motion-reduce:transition-none ${open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"}`}
          />
        </span>
      </button>

      {/* Positioned against the fixed header, so it always starts right below the 80px bar. */}
      <div
        id="mobile-menu"
        inert={!open}
        className={`absolute inset-x-0 top-full flex h-[calc(100dvh-5rem)] flex-col overflow-y-auto border-t border-white/5 bg-night px-6 pt-6 pb-10 transition duration-300 motion-reduce:transition-none md:px-12 ${open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"}`}
      >
        <nav aria-label="Mobile">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => {
              const isCurrent = link.label === current;
              return (
                <li key={link.href} className="border-b border-white/5">
                  <Link
                    href={link.href}
                    onClick={close}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`flex items-center justify-between py-5 font-display text-2xl leading-8 font-semibold transition-colors hover:text-brand ${isCurrent ? "text-brand" : "text-ink"}`}
                  >
                    {link.label}
                    {isCurrent && <span aria-hidden className="size-2 rounded-full bg-brand" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-auto flex flex-col gap-3 pt-10">
          <Link
            href="/possibilities"
            onClick={close}
            className="rounded-full border border-white/20 px-6 py-4 text-center text-sm leading-5 font-semibold text-ink transition-colors hover:border-white/40 hover:bg-white/5"
          >
            Explore Possibilities
          </Link>
          <Link
            href={WAITLIST_HREF}
            onClick={close}
            className="rounded-full bg-brand px-6 py-4 text-center text-sm leading-5 font-bold text-white shadow-[0_0_15px_#ff650066] transition hover:bg-brand-hover"
          >
            JOIN THE WAITLIST
          </Link>
        </div>
      </div>
    </div>
  );
}
