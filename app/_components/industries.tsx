import Image from "next/image";
import Link from "next/link";
import { Container } from "./ui";

const INDUSTRIES = [
  {
    title: "Healthcare",
    href: "/industries#healthcare",
    description:
      "Remote surgical guidance, anatomy visualisation and medical training made accessible to every clinic.",
    image: "/images/healthcare.jpg",
    alt: "A holographic anatomy scan glowing orange in a dark surgery room",
    icon: { src: "/images/icon-healthcare.svg", width: 15, height: 13 },
  },
  {
    title: "Education",
    href: "/industries#education",
    description:
      "Bringing STEM concepts to life in classrooms without physical laboratory equipment.",
    image: "/images/education.jpg",
    alt: "Holographic planets floating between library shelves",
    icon: { src: "/images/icon-education.svg", width: 17, height: 11 },
  },
  {
    title: "Real Estate",
    href: "/industries#real-estate",
    description:
      "Walk clients through unbuilt spaces and test designs at true scale before construction begins.",
    image: "/images/real-estate.jpg",
    alt: "A glowing wireframe architectural model in a dark studio",
    icon: { src: "/images/icon-real-estate.svg", width: 12, height: 14 },
  },
  {
    title: "Media",
    href: "/industries#creative",
    description:
      "Immersive shows, cinematic storytelling and interactive experiences for audiences of every size.",
    image: "/images/media.jpg",
    alt: "Orange light beams over a silhouetted crowd at a live show",
    icon: { src: "/images/icon-media.svg", width: 14, height: 10 },
  },
];

export function Industries() {
  return (
    <section id="industries" className="bg-coal px-6 py-24 md:px-12 lg:px-32 lg:py-32">
      <Container>
        <div className="flex flex-col gap-4">
          <h2 className="text-4xl leading-[1.5] font-bold text-ink md:text-5xl">
            Building New Possibilities <br className="hidden md:block" />
            Across Industries.
          </h2>
          <p className="max-w-[600px] text-lg leading-7 text-ink/70">
            When we lower the cost of entry, we change who gets to build the{" "}
            <br className="hidden md:block" />
            future.
          </p>
        </div>

        <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {INDUSTRIES.map((industry) => (
            <IndustryCard key={industry.title} {...industry} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function IndustryCard({ title, href, description, image, alt, icon }: (typeof INDUSTRIES)[number]) {
  return (
    <article className="relative">
      {/* Orange rim glows sitting behind the translucent card */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-b-[30px]">
        <Image
          src="/images/card-edge-right-sm.svg"
          alt=""
          width={18.9341}
          height={124.505}
          className="absolute top-[123px] right-0 opacity-60 blur-[24px]"
        />
        <div className="absolute top-[177px] -left-[4px] flex h-[125px] w-[28px] items-center justify-center opacity-60 blur-[24px]">
          <Image
            src="/images/card-edge-left-sm.svg"
            alt=""
            width={75.6864}
            height={53.4827}
            className="max-w-none flex-none rotate-[82.81deg] skew-x-[62.1deg] scale-y-47"
          />
        </div>
      </div>

      <div className="relative flex h-[458px] flex-col overflow-hidden rounded-b-[30px] border border-t-0 border-white/10 bg-card">
        <div className="relative h-[180px] shrink-0 bg-night">
          <Image
            src={image}
            alt={alt}
            fill
            sizes="(min-width: 1024px) 275px, (min-width: 640px) 45vw, 90vw"
            className="object-cover opacity-60"
          />
        </div>

        <div className="flex flex-1 flex-col px-6 pb-6">
          <div className="-ml-2 mt-[22px] flex size-8 items-center justify-center rounded-full border border-hairline bg-black/50">
            <Image src={icon.src} alt="" width={icon.width} height={icon.height} />
          </div>
          <h3 className="mt-[13px] font-display text-xl leading-7 font-bold text-ink">{title}</h3>
          <p className="mt-4 text-sm leading-[22.75px] text-ink/70">{description}</p>
          <Link
            href={href}
            aria-label={`Explore ${title}`}
            className="group mt-auto flex items-center gap-2 self-start pt-6 font-display text-xs leading-[18px] font-bold tracking-[0.1em] text-brand"
          >
            EXPLORE
            <Image
              src="/images/chevron-right.svg"
              alt=""
              width={6.25}
              height={10}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
