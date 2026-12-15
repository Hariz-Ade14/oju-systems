import Image from "next/image";
import type { ComponentProps } from "react";

/** Widely tracked JetBrains Mono section label, e.g. "THE EXPERIENCE". */
export function SeerEyebrow({ className = "", ...props }: ComponentProps<"p">) {
  return (
    <p
      className={`font-tech text-sm leading-[21px] tracking-[0.285em] text-brand uppercase ${className}`}
      {...props}
    />
  );
}

/** Rounded photo tile on the graphite placeholder background. */
export function PhotoTile({
  src,
  alt,
  sizes,
  className = "",
  children,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={`relative overflow-hidden rounded-[32px] bg-edge ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      {children}
    </div>
  );
}
