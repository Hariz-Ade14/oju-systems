import Image from "next/image";

const AUDIENCES = [
  {
    title: "Business owners",
    description:
      "Unlock new revenue streams and operational efficiencies through spatial insight.",
    icon: "/images/possibilities/audience-business.svg",
  },
  {
    title: "Brands and marketing agencies",
    description: "Transform campaign engagement with high-impact immersive storytelling.",
    icon: "/images/possibilities/audience-brands.svg",
  },
  {
    title: "Creative studios",
    description: "Expand your creative toolkit with medium-defining spatial technology.",
    icon: "/images/possibilities/audience-studios.svg",
  },
  {
    title: "Architects and designers",
    description: "Bridge the gap between vision and reality with life-scale visualization.",
    icon: "/images/possibilities/audience-architects.svg",
  },
  {
    title: "Educational institutions",
    description: "Make complex subjects visceral and unforgettable for every student.",
    icon: "/images/possibilities/audience-education.svg",
  },
  {
    title: "Technology partners",
    description: "Collaborate on building the future of distributed spatial infrastructure.",
    icon: "/images/possibilities/audience-technology.svg",
  },
];

export function Audiences() {
  return (
    <section className="bg-abyss px-6 py-24 md:px-12 lg:px-[120px] lg:py-40">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-16 lg:gap-20">
        <h2 className="max-w-[800px] font-display text-4xl leading-[1.25] font-semibold text-ink md:text-5xl">
          It&apos;s Not Just About Experiencing <br className="hidden md:block" />
          Something New.
          <span className="block text-brand">It&apos;s About What You Can Do With It.</span>
        </h2>

        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {AUDIENCES.map((audience) => (
            <li
              key={audience.title}
              className="group flex min-h-[300px] flex-col justify-between rounded-[32px] border border-edge/60 bg-card p-10 transition-colors hover:border-brand/40"
            >
              <div className="flex flex-col gap-3">
                <Image src={audience.icon} alt="" width={32} height={32} />
                <h3 className="pt-3 font-display text-2xl leading-9 font-bold text-ink">
                  {audience.title}
                </h3>
                <p className="text-[15px] leading-6 text-ink/60">{audience.description}</p>
              </div>
              <div className="flex justify-end opacity-0 transition-opacity group-hover:opacity-100">
                <Image src="/images/arrow-up-right.svg" alt="" width={16} height={16} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
