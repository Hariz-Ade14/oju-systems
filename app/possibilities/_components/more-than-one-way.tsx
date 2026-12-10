import Image from "next/image";

export function MoreThanOneWay() {
  return (
    <section className="bg-coal px-6 py-24 md:px-12 lg:px-[120px]">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-12 lg:flex-row lg:gap-[120px]">
        <div className="relative h-[300px] w-full shrink-0 overflow-hidden rounded-[32px] border border-edge sm:h-[400px] lg:w-[540px]">
          <Image
            src="/images/possibilities/more-than-one-way.jpg"
            alt="Dark graphite rock split by glowing orange light"
            fill
            sizes="(min-width: 1024px) 540px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(36.49deg,var(--color-coal)_0%,transparent_100%)] opacity-40" />
        </div>

        <div className="flex max-w-[540px] flex-col gap-8">
          <h2 className="font-display text-4xl leading-[1.17] font-semibold text-ink md:text-5xl">
            There&apos;s More Than One Way to Experience the World.
          </h2>
          <p className="text-lg leading-8 text-ink/70 md:text-xl">
            Conventional screens and traditional presentations are not the only ways to communicate,
            explore or interact with ideas. Spatial computing opens up new ways to bring digital
            experiences into the world around us.
          </p>
        </div>
      </div>
    </section>
  );
}
