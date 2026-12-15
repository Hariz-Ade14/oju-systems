import Image from "next/image";

const numberClass = "font-tech text-lg leading-7 text-brand";
const titleClass = "font-display text-2xl leading-9 font-bold text-ink uppercase md:text-[30px]";
const bodyClass = "text-lg leading-7 text-ink/70";
const cardClass = "relative overflow-hidden rounded-[32px] border border-white/5 bg-edge";

export function Beliefs() {
  return (
    <section className="bg-coal px-6 py-24 md:px-12 lg:px-24 lg:py-32">
      <div className="mx-auto flex max-w-[1248px] flex-col gap-16 lg:gap-20">
        <h2 className="font-display text-3xl leading-10 font-semibold text-ink uppercase md:text-4xl">
          What we believe.
        </h2>

        <div className="grid gap-8 lg:h-[700px] lg:grid-cols-[821fr_395fr] lg:grid-rows-[1fr_193px]">
          {/* 01 — large image card */}
          <article className={`${cardClass} flex min-h-[420px] flex-col justify-end`}>
            <div aria-hidden className="absolute inset-0">
              <Image
                src="/images/about/belief-access.jpg"
                alt=""
                fill
                sizes="(min-width: 1024px) 821px, 100vw"
                className="object-cover opacity-40"
              />
              <div className="absolute inset-0 bg-linear-to-r from-edge via-edge/0 via-50% to-edge/0" />
            </div>
            <div className="relative p-8 md:p-12">
              <p className={`${numberClass} pb-4`}>01</p>
              <h3 className={`${titleClass} pb-4`}>Access before complexity</h3>
              <p className={`${bodyClass} max-w-[448px]`}>
                Make experiences easier for people to access, explore and understand.
              </p>
            </div>
          </article>

          {/* 02 — tall card with inset image */}
          <article className={`${cardClass} flex flex-col p-8 md:p-12`}>
            <div
              aria-hidden
              className="absolute inset-x-0 top-0 h-[236px] bg-[radial-gradient(circle_229px_at_50%_50%,rgba(255,101,0,0.15)_0%,rgba(255,101,0,0)_70%)] opacity-30"
            />
            <p className={`${numberClass} relative pb-4`}>02</p>
            <h3 className={`${titleClass} relative pb-6`}>Possibility over specifications</h3>
            <p className={`${bodyClass} relative`}>
              Focus on what people can do with technology, not just what the technology can do.
            </p>
            <div className="relative mt-8 h-[120px] shrink-0 overflow-hidden rounded-2xl lg:mt-auto">
              <Image
                src="/images/about/belief-possibility.jpg"
                alt="A dark crystalline form glowing amber from within"
                fill
                sizes="(min-width: 1024px) 300px, 100vw"
                className="object-cover"
              />
            </div>
          </article>

          {/* 03 — wide strip */}
          <article
            className={`${cardClass} flex flex-col gap-8 p-8 md:flex-row md:items-center md:justify-between md:p-12 lg:col-span-2`}
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-12">
              <p className={numberClass}>03</p>
              <div className="flex flex-col gap-2">
                <h3 className={titleClass}>Innovation with purpose</h3>
                <p className={bodyClass}>
                  Build experiences that have meaningful applications in the real world.
                </p>
              </div>
            </div>
            <div className="relative h-24 w-full shrink-0 overflow-hidden rounded-xl md:w-64">
              <Image
                src="/images/about/belief-innovation.jpg"
                alt=""
                fill
                sizes="256px"
                className="object-cover opacity-50"
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
