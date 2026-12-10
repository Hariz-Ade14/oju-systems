import Image from "next/image";
import { ButtonLink, contactHref } from "../../_components/ui";

export function PossibilitiesCta() {
  return (
    <section className="relative flex min-h-[600px] items-center justify-center overflow-hidden px-6 py-24">
      <div aria-hidden className="absolute inset-0">
        <Image
          src="/images/possibilities/cta.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#666] mix-blend-multiply" />
        <div className="absolute inset-0 bg-linear-to-t from-coal via-coal/0 to-coal" />
      </div>

      <div className="relative flex w-full max-w-[800px] flex-col items-center gap-6 px-6 text-center">
        <h2 className="font-display text-4xl leading-[1.14] font-bold text-ink md:text-[56px]">
          Have an Idea for What Spatial Computing Could Do for You?
        </h2>
        <p className="pb-4 text-lg leading-[30px] text-ink/70 md:text-xl">
          Tell us what you&apos;re trying to create. Let&apos;s explore what&apos;s possible.
        </p>
        <ButtonLink
          href={contactHref("An idea for spatial computing")}
          size="lg"
          className="shadow-[0_0_20px_#ff650066]"
        >
          Let&apos;s explore it together
        </ButtonLink>
      </div>
    </section>
  );
}
