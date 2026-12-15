import Image from "next/image";

export function Vision() {
  return (
    <section className="relative flex min-h-[600px] items-center justify-center overflow-hidden px-6 py-24">
      <div aria-hidden className="absolute inset-0">
        <Image src="/images/about/vision.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-coal/40" />
        <div className="absolute inset-0 bg-linear-to-b from-coal via-coal/0 to-coal" />
      </div>

      <div className="relative flex max-w-[896px] flex-col items-center gap-8 text-center md:px-6">
        <h2 className="font-display text-4xl leading-[1.25] font-extrabold text-ink uppercase md:text-5xl">
          A world where spatial <br className="hidden md:block" />
          computing <br className="hidden md:block" />
          is part of everyday life.
        </h2>
        <p className="max-w-[672px] text-lg leading-[29.25px] text-ink/80">
          We envision a future where people can interact with information, environments and
          experiences in ways that go beyond conventional screens. We&apos;re working towards making
          that future more accessible.
        </p>
      </div>
    </section>
  );
}
