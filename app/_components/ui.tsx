import Link from "next/link";
import type { ComponentProps } from "react";

const CONTACT_EMAIL = "hello@ojusystems.com";

export function contactHref(subject: string) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
}

export const WAITLIST_HREF = "/the-seer#waitlist";

/** Renders next/link for in-app routes and a plain anchor for mailto:/external URLs. */
export function SmartLink({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  if (href.startsWith("/")) return <Link href={href} {...props} />;
  return <a href={href} {...props} />;
}

type ButtonVariant = "primary" | "outline" | "outline-brand" | "tint";
type ButtonSize = "md" | "base" | "lg";

const buttonVariants: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-white shadow-[0_0_15px_#ff650066] hover:bg-brand-hover hover:shadow-[0_0_24px_#ff650080]",
  outline: "border border-white/20 text-white hover:border-white/40 hover:bg-white/5",
  "outline-brand": "border border-brand text-brand hover:bg-brand/10",
  tint: "border border-brand/30 bg-brand/10 text-brand hover:bg-brand/20",
};

const buttonSizes: Record<ButtonSize, string> = {
  md: "px-10 py-4 text-sm leading-5 tracking-[0.05em]",
  base: "px-10 py-4 text-base leading-6",
  lg: "px-12 py-5 text-lg leading-[27px] tracking-[0.025em]",
};

export function ButtonLink({
  variant = "primary",
  size = "md",
  radius = "rounded-full",
  className = "",
  ...props
}: ComponentProps<"a"> & {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  radius?: string;
}) {
  return (
    <SmartLink
      className={`inline-flex items-center justify-center ${radius} text-center font-bold uppercase transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand ${buttonSizes[size]} ${buttonVariants[variant]} ${className}`}
      {...props}
    />
  );
}

export function Eyebrow({ className = "", ...props }: ComponentProps<"p">) {
  return (
    <p
      className={`font-mono text-sm leading-5 font-bold tracking-[0.1em] text-brand uppercase ${className}`}
      {...props}
    />
  );
}

/** Shared horizontal frame: 1184px content at the 1440px design width. */
export function Container({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={`mx-auto w-full max-w-[1184px] ${className}`} {...props} />;
}
