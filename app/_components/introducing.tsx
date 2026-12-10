import Image from "next/image";
import { Container, Eyebrow } from "./ui";

const PILLARS = [
  {
    title: "Hardware",
    description:
      "Accessible devices designed to bring spatial experiences within reach of everyday people and businesses.",
    icon: { src: "/images/icon-hardware.svg", width: 20, height: 20 },
  },
  {
    title: "Software & Experiences",
    description:
      "Applications and immersive experiences that turn new possibilities into everyday value.",
    icon: { src: "/images/icon-software.svg", width: 22.5, height: 20 },
  },
  {
    title: "Infrastructure",
    description:
      "Shared networks and local systems that deliver high-quality 3D experiences even where connectivity is limited.",
    icon: { src: "/images/icon-infrastructure.svg", width: 25, height: 20 },
  },
];

export function Introducing() {
  return (
    <section id="about" className="bg-coal px-6 py-24 md:px-12 lg:px-32 lg:py-32">
      <Container className="flex flex-col items-center gap-16 lg:gap-24">
        <div className="flex max-w-[800px] flex-col items-center gap-4 text-center">
          <Eyebrow>Introducing Oju</Eyebrow>
          <h2 className="font-display text-4xl leading-[1.5] font-bold text-ink md:text-5xl">
            We&apos;re Making Access Possible.
          </h2>
          <p className="pt-2 text-lg leading-7 text-ink/70">
            Oju is building an ecosystem of products, experiences and technologies designed to make
            spatial computing more accessible and practical.
          </p>
        </div>

        <div className="grid w-full gap-12 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <div key={pillar.title} className="flex flex-col gap-6">
              <div className="flex size-12 items-center justify-center rounded-xl border border-brand/30 bg-graphite">
                <Image
                  src={pillar.icon.src}
                  alt=""
                  width={pillar.icon.width}
                  height={pillar.icon.height}
                />
              </div>
              <h3 className="font-display text-xl leading-7 font-bold text-ink">{pillar.title}</h3>
              <p className="max-w-[340px] text-base leading-[26px] text-ink/70">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
