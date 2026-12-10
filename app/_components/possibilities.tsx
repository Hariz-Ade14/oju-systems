import Image from "next/image";
import Link from "next/link";
import { Container, Eyebrow } from "./ui";

const POSSIBILITIES = [
  {
    number: "01",
    title: "Experience differently",
    description: "Explore spaces, products and environments in new ways.",
    image: "/images/experience.jpg",
    alt: "A minimal dark room lit by a glowing spatial interface",
  },
  {
    number: "02",
    title: "Create differently",
    description: "Bring ideas, stories and concepts to life.",
    image: "/images/create.jpg",
    alt: "A glowing orange ribbon of light sculpted in mid-air",
  },
  {
    number: "03",
    title: "Learn differently",
    description: "Make complex ideas easier to explore and understand.",
    image: "/images/learn.jpg",
    alt: "A holographic anatomical heart floating in a futuristic classroom",
  },
];

export function Possibilities() {
  return (
    <section id="possibilities" className="bg-night px-6 py-24 md:px-12 lg:px-32 lg:py-32">
      <Container>
        <div className="flex flex-col items-center gap-4 text-center">
          <Eyebrow>Possibilities</Eyebrow>
          <h2 className="font-display text-4xl leading-[1.5] font-bold text-ink md:text-5xl">
            Imagine What&apos;s Possible.
          </h2>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {POSSIBILITIES.map((item) => (
            <PossibilityCard key={item.number} {...item} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function PossibilityCard({
  number,
  title,
  description,
  image,
  alt,
}: (typeof POSSIBILITIES)[number]) {
  return (
    <article className="relative">
      {/* Orange rim glows sitting behind the translucent card */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-[30px]">
        <Image
          src="/images/card-edge-right-lg.svg"
          alt=""
          width={25.4451}
          height={141.359}
          className="absolute top-[139.6px] right-0 opacity-60 blur-[30px]"
        />
        <div className="absolute top-[201px] -left-[5px] flex h-[142px] w-[38px] items-center justify-center opacity-60 blur-[30px]">
          <Image
            src="/images/card-edge-left-lg.svg"
            alt=""
            width={86.2013}
            height={62.2278}
            className="max-w-none flex-none rotate-[81.51deg] skew-x-[57.4deg] scale-y-54"
          />
        </div>
      </div>

      <div className="relative flex h-[520px] flex-col rounded-[30px] border border-white/10 bg-card p-8">
        <div className="relative min-h-[160px] shrink grow-0 basis-[240px] overflow-hidden rounded-xl">
          <Image
            src={image}
            alt={alt}
            fill
            sizes="(min-width: 1024px) 304px, (min-width: 768px) 45vw, 90vw"
            className="object-cover"
          />
        </div>
        <p className="mt-8 font-mono text-sm leading-5 font-bold tracking-[0.1em] text-brand">
          {number}
        </p>
        <h3 className="mt-4 font-display text-2xl leading-8 font-bold text-ink uppercase">
          {title}
        </h3>
        <p className="mt-4 text-sm leading-[22.75px] text-ink/70">{description}</p>
        <Link
          href="/possibilities"
          className="group mt-auto flex items-center gap-3 self-start pt-6 text-[13px] leading-[19.5px] font-bold tracking-[0.05em] text-white uppercase"
          aria-label={`Explore: ${title}`}
        >
          Explore
          <Image
            src="/images/arrow-right.svg"
            alt=""
            width={11.38}
            height={13}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
}
