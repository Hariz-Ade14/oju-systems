import Image from "next/image";

export function PossibilitiesHero() {
  return (
    <section className="relative flex min-h-[900px] items-center justify-center overflow-hidden px-6 pt-20 pb-16">
      <div aria-hidden className="absolute inset-0">
        <Image
          src="/images/possibilities/hero.jpg"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-linear-to-b from-coal/40 via-coal/80 to-coal" />
      </div>
      <div
        aria-hidden
        className="absolute bottom-0 left-1/2 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-brand/10 blur-[120px]"
      />

      <div className="relative flex w-full max-w-[900px] flex-col items-center gap-6 text-center md:px-6">
        <h1 className="font-display text-5xl leading-[1.09] font-extrabold tracking-[-0.025em] text-ink uppercase sm:text-7xl lg:text-[88px]">
          Imagine what <br className="hidden sm:block" />
          you could do.
        </h1>
        <p className="pt-2 font-display text-2xl leading-[1.5] font-semibold text-ink/90 md:text-[32px]">
          New ways to create, experience, communicate and connect.
        </p>
        <p className="max-w-[640px] text-lg leading-[30px] text-ink/70">
          From immersive product presentations to interactive storytelling, spatial computing opens
          up new ways to connect ideas with people. Oju wants to make those possibilities more
          accessible.
        </p>
      </div>
    </section>
  );
}
