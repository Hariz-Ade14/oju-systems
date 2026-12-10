import { ButtonLink, contactHref } from "../../_components/ui";

export function IndustriesCta() {
  return (
    <section className="relative flex flex-col items-center overflow-hidden bg-coal px-6 py-32 lg:py-[200px]">
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 size-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/10 blur-[120px]"
      />
      <div className="relative flex max-w-[800px] flex-col items-center gap-6 text-center md:px-10">
        <h2 className="font-display text-4xl leading-[1.5] font-bold text-ink md:text-[56px]">
          Have a Challenge Worth Reimagining?
        </h2>
        <p className="pb-6 text-lg leading-[32.5px] text-ink/60 md:text-xl">
          Whether you&apos;re exploring a new idea or looking for better ways to engage your
          audience, let&apos;s explore what spatial computing could make possible.
        </p>
        <ButtonLink
          href={contactHref("Partnership enquiry")}
          size="lg"
          className="shadow-[0_10px_20px_#ff650066]"
        >
          Discuss a partnership
        </ButtonLink>
      </div>
    </section>
  );
}
