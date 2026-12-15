const PILLARS = [
  {
    number: "01",
    title: "More Accessible Hardware",
    description:
      "By removing heavy onboard processing, we aim to deliver a lighter, more comfortable form factor that lowers the barrier to entry.",
  },
  {
    number: "02",
    title: "Smartphone-Powered",
    description:
      "Leveraging the supercomputer already in your pocket allows us to focus on premium optics and sensors rather than redundant chips.",
  },
  {
    number: "03",
    title: "Part of an Ecosystem",
    description:
      "Integration with Oju's software suite means The Seer is designed to work seamlessly with content built for the Global South.",
  },
];

export function PracticalAccess() {
  return (
    <section className="bg-abyss px-6 py-24 md:px-[60px] lg:py-[120px]">
      <div className="mx-auto flex max-w-[1320px] flex-col items-center gap-16 lg:gap-20">
        <div className="flex max-w-[800px] flex-col gap-6 text-center">
          <h2 className="font-display text-4xl leading-[1.5] font-bold text-ink uppercase md:text-5xl">
            Making immersive <br className="hidden md:block" />
            technology more practical <br className="hidden md:block" />
            to access.
          </h2>
          <p className="text-lg leading-[27px] text-ink/70">
            The Seer is being developed around a smartphone-powered approach, with the goal of
            reducing the hardware burden associated with immersive experiences.
          </p>
        </div>

        <ul className="grid w-full gap-8 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <li
              key={pillar.number}
              className="relative flex flex-col gap-4 overflow-hidden rounded-[32px] border border-hairline bg-edge/40 p-10"
            >
              <div
                aria-hidden
                className="absolute -top-10 -right-10 size-40 rounded-full bg-brand/5 blur-[64px]"
              />
              <p className="font-tech text-2xl leading-9 text-brand">{pillar.number}</p>
              <h3 className="pt-4 font-display text-2xl leading-9 font-bold text-ink">
                {pillar.title}
              </h3>
              <p className="text-base leading-[25.6px] text-ink/60">{pillar.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
