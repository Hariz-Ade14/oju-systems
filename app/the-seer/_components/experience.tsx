import { PhotoTile, SeerEyebrow } from "./shared";

export function Experience() {
  return (
    <section className="bg-coal px-6 py-24 md:px-[60px] lg:py-[120px]">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-16">
        <div className="flex flex-col gap-4">
          <SeerEyebrow>The Experience</SeerEyebrow>
          <h2 className="font-display text-4xl leading-[1.5] font-bold tracking-[-0.02em] text-ink uppercase md:text-5xl">
            More than what you see on a screen.
          </h2>
          <p className="max-w-[700px] text-lg leading-[27px] text-ink/70">
            Spatial computing isn&apos;t just about looking at a display; it&apos;s about being
            present within a digital landscape. We are building the gateway to new ways of
            interacting with digital worlds.
          </p>
        </div>

        <div className="grid gap-6 lg:h-[600px] lg:grid-cols-[872fr_424fr]">
          <PhotoTile
            src="/images/the-seer/experience-landscape.jpg"
            alt="A wide, immersive digital landscape with glowing floating data points"
            sizes="(min-width: 1024px) 872px, 100vw"
            className="h-[360px] lg:h-full"
          >
            <div className="absolute inset-0 bg-linear-to-t from-black/60 to-black/0" />
          </PhotoTile>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2">
            <PhotoTile
              src="/images/the-seer/experience-interface.jpg"
              alt="A person reaching toward an invisible interface in a dimly lit room"
              sizes="(min-width: 1024px) 424px, (min-width: 640px) 50vw, 100vw"
              className="h-[288px] lg:h-full"
            />
            <PhotoTile
              src="/images/the-seer/experience-lens.jpg"
              alt="Close-up of a premium optical lens refracting light"
              sizes="(min-width: 1024px) 424px, (min-width: 640px) 50vw, 100vw"
              className="h-[288px] lg:h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
