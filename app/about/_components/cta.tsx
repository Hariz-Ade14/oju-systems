import { contactHref } from "../../_components/ui";

export function AboutCta() {
  return (
    <section className="bg-coal px-6 py-24 md:px-12 lg:px-24 lg:py-40">
      <div className="mx-auto flex max-w-[1248px] flex-col items-center text-center">
        <h2 className="pb-8 font-display text-4xl leading-[1.1] font-bold text-ink uppercase md:text-5xl md:leading-none">
          Let&apos;s make something possible.
        </h2>
        <p className="max-w-[680px] pb-12 text-lg leading-[32.5px] text-ink/70 md:text-xl">
          Whether you&apos;re a business, institution, creative professional or potential partner,
          we&apos;d like to hear what you&apos;re imagining.
        </p>
        <a
          href={contactHref("Let's make something possible")}
          className="mb-8 rounded-xl bg-brand px-10 py-4 text-lg leading-7 font-bold text-white uppercase shadow-[0_0_15px_#ff65004d] transition hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          Get in touch
        </a>
        <a
          href="mailto:hello@ojusystems.com"
          className="text-xl leading-7 font-medium tracking-[-0.025em] text-brand hover:underline"
        >
          hello@ojusystems.com
        </a>
      </div>
    </section>
  );
}
