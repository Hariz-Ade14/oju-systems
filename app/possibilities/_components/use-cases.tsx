import Image from "next/image";
import { ExploreLink, FramedImage, TechLabel } from "./shared";

type UseCase = {
  label: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  href: string;
};

const PRODUCT: UseCase = {
  label: "01 — Product experiences",
  title: "Bring Your Products to Life.",
  description:
    "Explore more engaging ways to showcase products and help customers understand what they're experiencing.",
  image: "/images/possibilities/product-experiences.jpg",
  alt: "A dark digital showroom with a product on display",
  href: "/industries#retail",
};

const SPACES: UseCase = {
  label: "02 — Virtual spaces",
  title: "Let People Experience a Place Before They Get There.",
  description: "Explore new ways to present properties, spaces and architectural concepts.",
  image: "/images/possibilities/virtual-spaces.jpg",
  alt: "A minimalist luxury interior lit by tall light panels",
  href: "/industries#real-estate",
};

const STORYTELLING: UseCase = {
  label: "03 — Creative storytelling",
  title: "Tell Stories People Can Step Into.",
  description: "Explore new forms of immersive storytelling, entertainment and creative expression.",
  image: "/images/possibilities/creative-storytelling.jpg",
  alt: "A figure stepping into a dark nebula streaked with amber light",
  href: "/industries#creative",
};

const LEARNING: UseCase = {
  label: "04 — Interactive learning",
  title: "Make Ideas Something People Can Experience.",
  description:
    "Bring learning concepts to life through immersive visualisation and interactive experiences.",
  image: "/images/possibilities/interactive-learning.jpg",
  alt: "Students in a dark classroom around a floating holographic solar system",
  href: "/industries#education",
};

const MARKETING: UseCase = {
  label: "05 — Experiential marketing",
  title: "Give People Something Worth Remembering.",
  description:
    "Create memorable brand activations and interactive experiences that invite audiences to participate.",
  image: "/images/possibilities/experiential-marketing.jpg",
  alt: "Visitors walking through a gallery lined with orange neon light tubes",
  href: "/industries#marketing",
};

const VISUALISATION: UseCase = {
  label: "06 — Visualisation",
  title: "See What You're Imagining.",
  description:
    "Explore new ways to communicate complex ideas through visual and spatial experiences.",
  image: "/images/possibilities/visualisation.jpg",
  alt: "A wireframe engineering part glowing orange in dark space",
  href: "/industries#healthcare",
};

export function UseCases() {
  return (
    <section className="bg-coal px-6 py-24 md:px-12 lg:px-[120px] lg:py-40">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-24 lg:gap-40">
        <SplitRow item={PRODUCT} imageSide="right" />
        <SplitRow item={SPACES} imageSide="left" />
        <FeatureCard item={STORYTELLING} />
        <SplitRow item={LEARNING} imageSide="right" />

        <div className="grid gap-16 md:grid-cols-2 md:gap-12">
          <StackedCard item={MARKETING} />
          <StackedCard item={VISUALISATION} className="md:pt-24" />
        </div>
      </div>
    </section>
  );
}

function UseCaseText({ item }: { item: UseCase }) {
  return (
    <div className="flex flex-col gap-4">
      <TechLabel>{item.label}</TechLabel>
      <h3 className="font-display text-4xl leading-[1.5] font-bold text-ink md:text-5xl">
        {item.title}
      </h3>
      <p className="pt-2 text-lg leading-[30px] text-ink/70">{item.description}</p>
      <div className="pt-4">
        <ExploreLink href={item.href} label={item.title} />
      </div>
    </div>
  );
}

function SplitRow({ item, imageSide }: { item: UseCase; imageSide: "left" | "right" }) {
  const image = (
    <FramedImage
      src={item.image}
      alt={item.alt}
      sizes="(min-width: 1024px) 672px, 100vw"
      className="h-[320px] sm:h-[420px] lg:h-[500px]"
    />
  );
  return (
    <div
      className={`grid items-center gap-10 lg:gap-16 ${imageSide === "right" ? "lg:grid-cols-[464fr_672fr]" : "lg:grid-cols-[672fr_464fr]"}`}
    >
      {imageSide === "left" && image}
      <UseCaseText item={item} />
      {imageSide === "right" && <div className="order-first lg:order-none">{image}</div>}
    </div>
  );
}

function FeatureCard({ item }: { item: UseCase }) {
  return (
    <div className="relative h-[560px] overflow-hidden rounded-[40px] border border-edge lg:h-[600px]">
      <Image
        src={item.image}
        alt={item.alt}
        fill
        sizes="(min-width: 1280px) 1200px, 100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-coal/90 via-coal/40 to-coal/0 p-8 md:p-16">
        <TechLabel className="pb-4">{item.label}</TechLabel>
        <h3 className="max-w-[600px] pb-4 font-display text-4xl leading-[1.5] font-bold text-ink md:text-5xl">
          {item.title}
        </h3>
        <p className="max-w-[500px] pb-8 text-lg leading-[27px] text-ink/70">{item.description}</p>
        <ExploreLink href={item.href} label={item.title} />
      </div>
    </div>
  );
}

function StackedCard({ item, className = "" }: { item: UseCase; className?: string }) {
  return (
    <div className={`flex flex-col gap-8 ${className}`}>
      <FramedImage
        src={item.image}
        alt={item.alt}
        sizes="(min-width: 768px) 576px, 100vw"
        className="h-[320px] lg:h-[440px]"
      />
      <div className="flex flex-col gap-4">
        <TechLabel>{item.label}</TechLabel>
        <h3 className="font-display text-3xl leading-[1.25] font-bold text-ink md:text-4xl">
          {item.title}
        </h3>
        <p className="text-base leading-[26px] text-ink/70">{item.description}</p>
        <div className="pt-2">
          <ExploreLink href={item.href} label={item.title} />
        </div>
      </div>
    </div>
  );
}
