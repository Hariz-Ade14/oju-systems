import Image from "next/image";
import { ButtonLink, Container, Eyebrow, WAITLIST_HREF } from "./ui";

export function TheSeer() {
  return (
    <section id="the-seer" className="overflow-hidden bg-night px-6 py-24 md:px-12 lg:px-32 lg:py-32">
      <Container className="flex flex-col items-center gap-4 text-center">
        <Eyebrow>In development</Eyebrow>
        <h2 className="font-display text-4xl leading-[1.5] font-bold text-ink md:text-5xl">
          Meet The Seer.
        </h2>
        <p className="max-w-[600px] pt-2 text-lg leading-7 text-ink/70">
          A new way to access immersive experiences, designed around Oju&apos;s vision of making
          spatial computing more accessible.
        </p>

        <div className="relative h-[300px] w-full max-w-[800px] sm:h-[475px]">
          <div className="absolute inset-x-0 top-12 flex justify-center py-12">
            <div className="relative">
              <div
                aria-hidden
                className="absolute top-1/2 left-1/2 h-32 w-80 -translate-x-1/2 -translate-y-1/2 bg-brand opacity-30 blur-[120px]"
              />
              <div className="relative aspect-[600/350] w-[min(600px,80vw)] shadow-[0_20px_100px_0_#000000cc]">
                <Image
                  src="/images/seer-headset.png"
                  alt="The Seer, Oju's spatial computing headset, shown in profile"
                  fill
                  sizes="(min-width: 768px) 600px, 80vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
          <div
            aria-hidden
            className="absolute inset-x-0 top-12 bottom-0 bg-linear-to-t from-night via-night/0 via-50% to-night/0"
          />
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-px bg-white/5 shadow-[0_0_20px_0_#ff65001a]"
          />
        </div>

        <p className="pt-12 pb-8 font-mono text-[11px] leading-[16.5px] tracking-[0.1em] text-white/30 uppercase italic">
          In development. Not yet commercially available.
        </p>
        <ButtonLink href={WAITLIST_HREF} variant="outline-brand" className="px-12 font-display">
          Discover the Seer
        </ButtonLink>
      </Container>
    </section>
  );
}
