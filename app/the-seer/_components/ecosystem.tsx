import Image from "next/image";

type Node = {
  title: string;
  description: string;
  icon: { src: string; width: number; height: number };
};

const HARDWARE: Node = {
  title: "Hardware",
  description: "The foundation of our physical ecosystem.",
  icon: { src: "/images/the-seer/icon-hardware.svg", width: 18, height: 18 },
};
const SOFTWARE: Node = {
  title: "Software",
  description: "Immersive experiences built for scale.",
  icon: { src: "/images/the-seer/icon-software.svg", width: 20.25, height: 18 },
};
const INFRASTRUCTURE: Node = {
  title: "Infrastructure",
  description: "Offline-first connectivity for all.",
  icon: { src: "/images/the-seer/icon-infrastructure.svg", width: 22.5, height: 18 },
};

function SupportingNode({ node }: { node: Node }) {
  return (
    <li className="flex w-full flex-col items-center gap-2 rounded-3xl border border-hairline bg-edge/40 p-8 text-center backdrop-blur-sm lg:w-[280px]">
      <span className="flex size-12 items-center justify-center rounded-full border border-edge bg-black">
        <Image
          src={node.icon.src}
          alt=""
          width={node.icon.width}
          height={node.icon.height}
          className="opacity-50"
        />
      </span>
      <h3 className="pt-4 font-display text-lg leading-[27px] font-bold text-ink">{node.title}</h3>
      <p className="max-w-[200px] text-[13px] leading-[19.5px] text-ink/50">{node.description}</p>
    </li>
  );
}

export function Ecosystem() {
  return (
    <section className="bg-void px-6 py-24 md:px-[60px] lg:py-[120px]">
      <div className="mx-auto flex max-w-[1320px] flex-col items-center gap-6 text-center">
        <h2 className="font-display text-4xl leading-[1.5] font-bold text-ink uppercase md:text-5xl">
          One product. Part of a bigger vision.
        </h2>
        <p className="max-w-[700px] text-lg leading-[27px] text-ink/70">
          The Seer doesn&apos;t exist in a vacuum. It is a critical node in a connected ecosystem
          designed to democratize technology across emerging markets.
        </p>

        <div className="relative w-full pt-16 pb-12 lg:pt-[104px]">
          <div aria-hidden className="absolute inset-x-0 top-[calc(50%+28px)] hidden h-px bg-edge lg:block" />
          <ul className="relative flex flex-col items-center gap-6 lg:flex-row lg:justify-between lg:gap-0">
            <SupportingNode node={HARDWARE} />
            <li className="flex w-full flex-col items-center gap-2 rounded-[32px] border-2 border-brand bg-coal p-10 text-center shadow-[0_0_20px_#ff650033] lg:w-[340px]">
              <span className="flex size-16 items-center justify-center rounded-full bg-brand shadow-[0_0_10px_#ff650066]">
                <Image src="/images/the-seer/icon-seer.svg" alt="" width={27.0035} height={24} />
              </span>
              <h3 className="pt-4 font-display text-[22px] leading-[33px] font-extrabold tracking-[0.025em] text-brand uppercase">
                The Seer
              </h3>
              <p className="max-w-[240px] text-sm leading-[21px] text-ink">
                The consumer interface for spatial experiences.
              </p>
            </li>
            <SupportingNode node={SOFTWARE} />
            <SupportingNode node={INFRASTRUCTURE} />
          </ul>
        </div>
      </div>
    </section>
  );
}
