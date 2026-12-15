import Image from "next/image";

export function AboutHero() {
  return (
    <section className="relative flex min-h-[800px] items-center justify-center overflow-hidden px-6 pt-20 pb-16">
      <div aria-hidden className="absolute inset-0">
        <Image
          src="/images/about/hero.jpg"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-linear-to-t from-coal via-coal/0 via-50% to-coal/0" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_824px_at_50%_50%,rgba(255,101,0,0.15)_0%,rgba(255,101,0,0)_70%)]" />
      </div>

      <div className="relative flex max-w-[896px] flex-col items-center gap-8 text-center md:px-6">
        <h1 className="font-display text-5xl leading-[1.1] font-extrabold tracking-[-0.025em] text-ink uppercase md:text-7xl">
          We believe access shapes possibility.
        </h1>
        <p className="max-w-[680px] text-lg leading-[32.5px] text-ink/80 md:text-xl">
          People cannot fully imagine what they have never had the opportunity to experience. Oju
          exists to change that.
        </p>
      </div>
    </section>
  );
}
