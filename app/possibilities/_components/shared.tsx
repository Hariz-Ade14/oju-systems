import Image from "next/image";
import Link from "next/link";
import type { ComponentProps } from "react";

/** "01 — PRODUCT EXPERIENCES"-style label in JetBrains Mono. */
export function TechLabel({ className = "", ...props }: ComponentProps<"p">) {
  return (
    <p
      className={`font-tech text-sm leading-[21px] tracking-[0.1em] text-brand uppercase ${className}`}
      {...props}
    />
  );
}

export function ExploreLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      aria-label={`Explore ${label}`}
      className="group inline-flex items-center gap-2 self-start text-base leading-6 font-medium tracking-[0.01em] text-ink transition-colors hover:text-brand"
    >
      EXPLORE
      <Image
        src="/images/arrow-right-light.svg"
        alt=""
        width={10.5}
        height={12}
        className="transition-transform group-hover:translate-x-1"
      />
    </Link>
  );
}

/** Rounded, bordered image frame used throughout the page. */
export function FramedImage({
  src,
  alt,
  sizes,
  className = "",
  radius = "rounded-[32px]",
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  radius?: string;
}) {
  return (
    <div className={`relative overflow-hidden border border-edge ${radius} ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
    </div>
  );
}
