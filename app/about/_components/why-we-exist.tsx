export function WhyWeExist() {
  return (
    <section className="bg-coal px-6 py-24 md:px-12 lg:px-24 lg:py-32">
      <div className="mx-auto flex max-w-[1248px] flex-col gap-6">
        <p className="pt-1.5 pb-0.5 font-tech text-xs leading-4 tracking-[0.1em] text-brand uppercase">
          Why we exist
        </p>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-24">
          <h2 className="font-display text-4xl leading-[1.25] font-semibold text-ink uppercase md:text-5xl">
            The future shouldn&apos;t be out of reach.
          </h2>
          <div className="flex flex-col gap-8 text-lg leading-[29.25px] text-ink/70 lg:pt-4">
            <p>
              Spatial computing is opening up new ways to interact with information, spaces and
              experiences. Yet, access to these possibilities remains limited for many people and
              organisations.
            </p>
            <p>
              We believe the next generation of computing should be more accessible, practical and
              relevant to everyday life.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
