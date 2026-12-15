import Image from "next/image";

const PILLARS = [
  {
    title: "Hardware",
    description: "Accessible devices designed to make immersive experiences easier to reach.",
    image: "/images/about/ecosystem-hardware.jpg",
  },
  {
    title: "Software & Experiences",
    description: "Stories, tools and environments that give people a reason to step in.",
    image: "/images/about/ecosystem-software.jpg",
  },
  {
    title: "Infrastructure",
    description: "The foundations that let experiences reach more people, in more places.",
    image: "/images/about/ecosystem-infrastructure.jpg",
  },
];

export function BeyondTheDevice() {
  return (
    <section className="bg-coal px-6 py-24 md:px-12 lg:px-24 lg:py-32">
      <div className="mx-auto flex max-w-[1248px] flex-col items-center gap-6 text-center">
        <h2 className="font-display text-4xl leading-[1.1] font-bold text-ink uppercase md:text-5xl md:leading-none">
          Building beyond the device.
        </h2>
        <p className="max-w-[672px] text-lg leading-[32.5px] text-ink/70 md:text-xl">
          Oju approaches spatial computing as a broader ecosystem of hardware, software,
          experiences and infrastructure.
        </p>

        <ul className="grid w-full gap-8 pt-14 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <li
              key={pillar.title}
              className="flex flex-col items-center rounded-[32px] border border-white/5 bg-edge p-8"
            >
              <div className="relative mb-8 h-64 w-full overflow-hidden rounded-2xl">
                {/* Desaturated in the design via a saturation blend; grayscale is the equivalent. */}
                <Image
                  src={pillar.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 330px, 100vw"
                  className="object-cover opacity-80 grayscale"
                />
                <div className="absolute inset-0 bg-linear-to-t from-edge to-edge/0" />
              </div>
              <h3 className="pb-4 font-display text-2xl leading-8 font-bold text-ink">
                {pillar.title}
              </h3>
              <p className="max-w-[320px] text-base leading-[26px] text-ink/70">
                {pillar.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
