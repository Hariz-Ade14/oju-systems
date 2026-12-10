import Image from "next/image";
import { ButtonLink, WAITLIST_HREF } from "./ui";

const heroGlow =
  "radial-gradient(527px 300.5px at 50% 520.5px, rgba(255,101,0,0.1) 0%, rgba(137,60,9,0.35) 30%, rgba(77,39,14,0.475) 45%, rgba(48,28,16,0.5375) 52.5%, rgba(18,18,18,0.6) 60%)";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[900px] items-center justify-center overflow-hidden bg-void px-6 py-32"
    >
      {/* Background art is laid out on the 1440px design canvas and centred. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2"
      >
        {/* Headset, cut out with the design's mask shape */}
        <div className="absolute top-[84px] left-[168px] h-[802.5px] w-[1272px] mask-[url(/images/hero-mask.svg)] mask-size-[100%_100%] mask-no-repeat">
          <div className="absolute top-[-385.5px] left-[-168.5px] h-[1554px] w-[1441px]">
            <Image
              src="/images/seer-headset.png"
              alt=""
              fill
              sizes="1441px"
              className="object-cover"
              preload
            />
          </div>
        </div>
        <div className="absolute top-[667px] left-0 h-[332px] w-full bg-[#090909] blur-[65px]" />
        <div
          className="absolute top-[79px] left-0 h-[821px] w-full opacity-50 blur-[75px]"
          style={{ backgroundImage: heroGlow }}
        />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[79px] h-[821px] bg-black/70" />

      <div className="relative flex w-full max-w-[1000px] flex-col items-center gap-6 text-center">
        <h1 className="font-display text-5xl leading-none font-extrabold tracking-[-0.04em] text-white uppercase sm:text-7xl lg:text-8xl">
          Now you can see
        </h1>
        <p className="font-display text-xl leading-[1.5] font-medium text-white/90 sm:text-[28px]">
          A whole new world of possibilities.
        </p>
        <p className="max-w-[700px] pt-2 text-lg leading-[1.625] text-ink/70 sm:text-xl">
          Discover new ways to create, experience, communicate and do more with spatial computing.
          Oju is making these possibilities more accessible to people and businesses.
        </p>
        <div className="flex flex-col items-center justify-center gap-6 pt-4 sm:flex-row">
          <ButtonLink href="/possibilities">Explore possibilities</ButtonLink>
          <ButtonLink href={WAITLIST_HREF} variant="outline">
            Join the waitlist
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
