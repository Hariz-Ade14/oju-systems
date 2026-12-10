import Image from "next/image";
import { ButtonLink, WAITLIST_HREF } from "./ui";

export function ClosingCta() {
  return (
    <section className="relative flex min-h-[600px] items-center justify-center overflow-hidden bg-night px-6 py-24 md:px-12">
      <div aria-hidden className="absolute inset-0 bg-linear-to-t from-night to-coal" />
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 size-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand opacity-10 blur-[240px]"
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-6 opacity-20">
        <Image src="/images/cta-strip.png" alt="" fill sizes="100vw" className="object-cover" />
      </div>

      <div className="relative flex w-full max-w-[1184px] flex-col items-center gap-6 text-center">
        <h2 className="font-display text-4xl leading-[1.25] font-extrabold text-ink md:text-[56px]">
          The Possibilities Are Closer <br className="hidden md:block" />
          Than You Think.
        </h2>
        <p className="max-w-[600px] text-lg leading-7 text-ink/70 md:text-xl">
          Discover what spatial computing could mean for you, your business or your industry.
        </p>
        <div className="flex flex-col items-center justify-center gap-6 pt-6 sm:flex-row">
          <ButtonLink href="/possibilities" className="font-display">
            Explore possibilities
          </ButtonLink>
          <ButtonLink href={WAITLIST_HREF} variant="outline" className="font-display">
            Join the waitlist
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
