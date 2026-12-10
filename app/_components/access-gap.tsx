import Image from "next/image";
import { Container, Eyebrow } from "./ui";

export function AccessGap() {
  return (
    <section className="bg-coal px-6 py-24 md:px-12 lg:px-32 lg:py-32">
      <Container className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <div className="flex flex-col gap-6">
          <Eyebrow>The access gap</Eyebrow>
          <h2 className="font-display text-4xl leading-[1.2] font-bold text-ink md:text-5xl">
            What if the <br className="hidden lg:block" />
            possibilities you&apos;ve <br className="hidden lg:block" />
            never considered were <br className="hidden lg:block" />
            simply possibilities <br className="hidden lg:block" />
            you haven&apos;t had <br className="hidden lg:block" />
            access to?
          </h2>
          <p className="max-w-[520px] pt-2 text-lg leading-[29.25px] text-ink/70">
            Spatial computing is opening up new ways to interact with the world around us. Yet, for
            many people and businesses, these experiences remain out of reach. The cost of
            technology, limited access and lack of exposure have kept many from exploring what is
            possible. We believe access should not be the barrier.
          </p>
        </div>

        <figure className="relative h-[480px] overflow-hidden rounded-[32px] bg-night lg:h-[680px]">
          <div className="absolute inset-0 bg-[linear-gradient(51.34deg,rgba(255,101,0,0.1)_0%,rgba(255,101,0,0)_100%)]" />
          <div className="absolute inset-0 rounded-[32px] border border-white/5" />
          <Image
            src="/images/access-gap.jpg"
            alt="A silhouetted person reaching into a glowing orange spatial interface in a dark corridor"
            fill
            sizes="(min-width: 1024px) 544px, 100vw"
            className="object-cover opacity-60"
          />
          <figcaption className="absolute right-8 bottom-8 left-8 flex items-center gap-3">
            <span className="size-2 rounded-full bg-brand" />
            <span className="font-mono text-[10px] leading-[15px] tracking-[0.1em] text-white/50 uppercase">
              Live system visualization
            </span>
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
