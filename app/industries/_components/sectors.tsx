import Image from "next/image";
import { contactHref, SmartLink } from "../../_components/ui";

type Sector = {
  id: string;
  number: string;
  sector: string;
  title: string;
  description: string;
  bullets: string[];
  cta: string;
  image: string;
  alt: string;
};

const REAL_ESTATE: Sector = {
  id: "real-estate",
  number: "01",
  sector: "Real Estate & Architecture",
  title: "Let People Experience Spaces Differently.",
  description:
    "Help people visualise spaces, explore properties and experience architectural concepts in new ways.",
  bullets: ["Virtual property walkthroughs", "Architectural visualisation", "Property presentations"],
  cta: "Explore Architecture",
  image: "/images/industries/real-estate.jpg",
  alt: "A warmly lit minimalist corridor with polished floors",
};

const RETAIL: Sector = {
  id: "retail",
  number: "02",
  sector: "Retail & Commerce",
  title: "Bring Products Closer to Customers.",
  description:
    "Create more engaging ways for customers to discover, understand and interact with products.",
  bullets: ["Product visualisation", "Virtual showrooms", "Interactive product experiences"],
  cta: "Explore Retail",
  image: "/images/industries/retail.jpg",
  alt: "A luxury boutique with holographic product displays",
};

const CREATIVE: Sector = {
  id: "creative",
  number: "03",
  sector: "Media, Entertainment & Creative",
  title: "Create Experiences People Remember.",
  description: "Explore new forms of storytelling, entertainment and creative expression.",
  bullets: ["Immersive storytelling", "Digital exhibitions", "Interactive entertainment"],
  cta: "Explore Creative Industries",
  image: "/images/industries/creative.jpg",
  alt: "",
};

const EDUCATION: Sector = {
  id: "education",
  number: "04",
  sector: "Education",
  title: "Make Learning More Experiential.",
  description:
    "Support learning through immersive visualisation, demonstrations and interactive environments.",
  bullets: ["Virtual learning environments", "Visual demonstrations", "Educational simulations"],
  cta: "Explore Education",
  image: "/images/industries/education.jpg",
  alt: "Students wearing spatial computing headsets around floating 3D diagrams",
};

const HEALTHCARE: Sector = {
  id: "healthcare",
  number: "05",
  sector: "Healthcare",
  title: "See Healthcare Education Differently.",
  description: "Explore immersive approaches to medical education, visualisation and training.",
  bullets: ["Anatomical visualisation", "Medical learning", "Training simulations"],
  cta: "Explore Healthcare",
  image: "/images/industries/healthcare.jpg",
  alt: "A holographic anatomical heart used for surgical training",
};

const MARKETING: Sector = {
  id: "marketing",
  number: "06",
  sector: "Marketing & Experiential",
  title: "Give Audiences Something to Experience.",
  description:
    "Explore new ways to engage audiences through interactive brand experiences and immersive campaigns.",
  bullets: ["Interactive activations", "Immersive campaigns", "Branded experiences"],
  cta: "Explore Marketing",
  image: "/images/industries/marketing.jpg",
  alt: "A festival stage lit by immersive orange and blue light",
};

export function Sectors() {
  return (
    <div className="bg-coal">
      <SplitSector sector={REAL_ESTATE} imageSide="right" tint />
      <SplitSector sector={RETAIL} imageSide="left" />
      <SpotlightSector sector={CREATIVE} />
      <SplitSector sector={EDUCATION} imageSide="right" />
      <FeaturedSector sector={HEALTHCARE} />
      <SplitSector sector={MARKETING} imageSide="left" />
    </div>
  );
}

function sectorHref(sector: Sector) {
  return contactHref(`Spatial computing for ${sector.sector}`);
}

function SectorMeta({ sector, centered = false }: { sector: Sector; centered?: boolean }) {
  return (
    <div
      className={`flex gap-x-4 gap-y-2 ${centered ? "flex-col items-center" : "flex-wrap items-center"}`}
    >
      <span className="font-tech text-sm leading-[21px] text-ink/40">{sector.number} / SECTOR</span>
      <span className="text-xs leading-[18px] font-bold tracking-[0.1em] text-brand uppercase">
        {sector.sector}
      </span>
    </div>
  );
}

function Bullet({ children }: { children: string }) {
  return (
    <li className="flex items-center gap-3 text-base leading-6 text-ink/80">
      <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-brand" />
      {children}
    </li>
  );
}

function SectorText({ sector }: { sector: Sector }) {
  return (
    <div className="flex flex-col justify-center px-6 py-16 md:p-20">
      <div className="pb-4">
        <SectorMeta sector={sector} />
      </div>
      <h3 className="max-w-[560px] pb-6 font-display text-4xl leading-[1.25] font-bold text-ink md:text-5xl">
        {sector.title}
      </h3>
      <p className="max-w-[480px] pb-10 text-lg leading-[29.25px] text-ink/70">
        {sector.description}
      </p>
      <ul className="flex flex-col gap-4 pb-10">
        {sector.bullets.map((bullet) => (
          <Bullet key={bullet}>{bullet}</Bullet>
        ))}
      </ul>
      <SmartLink
        href={sectorHref(sector)}
        className="group inline-flex items-center gap-3 self-start text-base leading-6 font-bold text-brand"
      >
        {sector.cta}
        <Image
          src="/images/arrow-right-brand.svg"
          alt=""
          width={12.25}
          height={14}
          className="transition-transform group-hover:translate-x-1"
        />
      </SmartLink>
    </div>
  );
}

function SplitSector({
  sector,
  imageSide,
  tint = false,
}: {
  sector: Sector;
  imageSide: "left" | "right";
  tint?: boolean;
}) {
  return (
    <section
      id={sector.id}
      className="grid border-b border-edge lg:h-[700px] lg:grid-cols-2"
    >
      <div
        className={`relative h-[360px] overflow-hidden bg-edge sm:h-[460px] lg:h-full ${imageSide === "right" ? "lg:order-last" : ""}`}
      >
        <Image
          src={sector.image}
          alt={sector.alt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
        {tint && <div className="absolute inset-0 bg-brand/5 mix-blend-overlay" />}
      </div>
      <SectorText sector={sector} />
    </section>
  );
}

function SpotlightSector({ sector }: { sector: Sector }) {
  return (
    <section
      id={sector.id}
      className="relative flex min-h-[800px] items-center justify-center overflow-hidden border-b border-edge px-6 py-24"
    >
      <div aria-hidden className="absolute inset-0">
        <Image
          src={sector.image}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-linear-to-r from-coal via-coal/0 to-coal" />
      </div>

      <div className="relative flex w-full max-w-[700px] flex-col items-center gap-4 text-center">
        <SectorMeta sector={sector} centered />
        <h3 className="pt-2 font-display text-5xl leading-none font-bold text-ink md:text-[64px]">
          {sector.title}
        </h3>
        <p className="pt-[15px] text-lg leading-[32.5px] text-ink/70 md:text-xl">
          {sector.description}
        </p>
        <ul className="flex flex-wrap justify-center gap-x-10 gap-y-3 py-8">
          {sector.bullets.map((bullet) => (
            <li key={bullet} className="flex items-center gap-2 text-base leading-6 text-ink/80">
              <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-brand" />
              {bullet}
            </li>
          ))}
        </ul>
        <SmartLink
          href={sectorHref(sector)}
          className="rounded-full border border-brand/30 bg-brand/10 px-8 py-4 text-base leading-6 font-bold text-brand transition-colors hover:bg-brand/20"
        >
          {sector.cta}
        </SmartLink>
      </div>
    </section>
  );
}

function FeaturedSector({ sector }: { sector: Sector }) {
  return (
    <section
      id={sector.id}
      className="relative grid overflow-hidden border-b border-edge bg-abyss lg:h-[700px] lg:grid-cols-2"
    >
      <div className="relative flex items-center justify-center px-6 pt-16 lg:p-0">
        <span
          aria-hidden
          className="pointer-events-none absolute top-1/2 -left-[150px] -translate-y-1/2 font-display text-[800px] leading-none font-extrabold text-ink opacity-5 select-none"
        >
          {sector.number}
        </span>
        <div className="relative h-[460px] w-full max-w-[450px] overflow-hidden rounded-[32px] border border-edge shadow-[0_25px_50px_-12px_#00000040] lg:h-[550px]">
          <Image
            src={sector.image}
            alt={sector.alt}
            fill
            sizes="450px"
            className="object-cover"
          />
        </div>
      </div>
      <SectorText sector={sector} />
    </section>
  );
}
