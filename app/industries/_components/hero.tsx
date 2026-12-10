import Image from "next/image";

export function IndustriesHero() {
  return (
    <section className="relative flex min-h-[800px] items-center justify-center overflow-hidden px-6 pt-20 pb-16">
      <div aria-hidden className="absolute inset-0">
        <Image
          src="/images/industries/hero.jpg"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-linear-to-b from-coal/60 via-coal/20 to-coal" />
      </div>

      <div className="relative flex w-full max-w-[900px] flex-col items-center gap-6 text-center md:px-10">
        <p className="font-tech text-sm leading-[21px] tracking-[0.285em] text-brand uppercase">
          Industries
        </p>
        <h1 className="font-display text-5xl leading-[1.1] font-extrabold tracking-[-0.05em] text-ink uppercase sm:text-7xl lg:text-[80px]">
          New possibilities. Across every industry.
        </h1>
        <p className="max-w-[700px] pt-2 text-lg leading-8 text-ink/70 md:text-xl">
          Every industry has things that are difficult to communicate, demonstrate, experience or
          understand through conventional methods. Spatial computing offers new ways to approach
          those challenges.
        </p>
      </div>
    </section>
  );
}
