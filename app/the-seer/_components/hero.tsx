import Image from "next/image";
import { ButtonLink } from "../../_components/ui";

const heroGlow =
  "radial-gradient(circle 1104px at 70% 50%, rgba(255,101,0,0.08) 0%, rgba(137,60,9,0.54) 35%, rgba(77,39,14,0.77) 52.5%, rgba(48,28,16,0.885) 61.25%, #121212 70%)";

export function SeerHero() {
  return (
    <section className="relative flex min-h-[900px] items-center overflow-hidden px-6 pt-28 pb-20 md:px-[60px] lg:pt-20 lg:pb-0">
      <div aria-hidden className="absolute inset-0" style={{ backgroundImage: heroGlow }} />

      <div className="relative mx-auto flex w-full max-w-[1320px] flex-col items-start gap-16 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex w-full max-w-[600px] flex-col items-start gap-6">
          <p className="flex items-center gap-2 font-tech text-xs leading-[18px] tracking-[0.1em] text-brand uppercase">
            <span aria-hidden className="size-2 rounded-full bg-brand" />
            In Development • Prototype Stage 02
          </p>
          <h1 className="font-display text-6xl leading-none font-extrabold tracking-[-0.03em] text-ink uppercase md:text-8xl">
            Meet the <br />
            Seer.
          </h1>
          <p className="font-display text-xl leading-[1.5] font-semibold text-ink/90 md:text-2xl">
            A new way to experience immersive worlds.
          </p>
          <p className="max-w-[500px] pt-2 pb-4 text-lg leading-[28.8px] text-ink/70">
            Designed as part of Oju&apos;s vision to make spatial computing more accessible, The
            Seer is being developed to bring immersive experiences closer to more people.
          </p>
          <ButtonLink href="#waitlist" size="base" radius="rounded-2xl">
            Join the waitlist
          </ButtonLink>
        </div>

        <div className="relative w-full max-w-[700px] self-center">
          <div
            aria-hidden
            className="absolute -inset-x-[175px] -inset-y-[125px] rounded-full bg-brand opacity-20 blur-[120px]"
          />
          <div className="relative flex aspect-[7/5] w-full justify-center shadow-[0_0_30px_0_#ff650066]">
            <div className="relative aspect-square h-full">
              <Image
                src="/images/the-seer/hero-headset.jpg"
                alt="The Seer headset: a dark matte visor with orange accent lighting"
                fill
                preload
                sizes="(min-width: 1024px) 500px, 70vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
