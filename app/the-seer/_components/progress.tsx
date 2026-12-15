import { PhotoTile } from "./shared";

const STAGES = [
  { label: "Design", reached: true },
  { label: "Development", reached: true },
  { label: "Testing", reached: false },
  { label: "Waitlist", reached: false },
];

function Badge({ children }: { children: string }) {
  return (
    <span className="absolute top-6 left-6 rounded-full bg-black/40 px-3 py-2 font-tech text-[10px] leading-[15px] tracking-[0.1em] text-ink uppercase backdrop-blur-md">
      {children}
    </span>
  );
}

export function Progress() {
  return (
    <section className="bg-coal px-6 py-24 md:px-[60px] lg:py-[120px]">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-[600px] flex-col gap-4">
            <h2 className="font-display text-4xl leading-[1.5] font-bold text-ink uppercase md:text-5xl">
              We&apos;re building what&apos;s next.
            </h2>
            <p className="text-lg leading-[27px] text-ink/70">
              The Seer is evolving through design, development and testing. Follow our progress as
              we work towards making immersive technology more accessible.
            </p>
          </div>

          <div className="flex w-full max-w-[400px] flex-col gap-4">
            <ol
              aria-label="Development progress: currently in development"
              className="flex justify-between font-tech text-[10px] leading-[15px] uppercase"
            >
              {STAGES.map((stage) => (
                <li key={stage.label} className={stage.reached ? "text-brand" : "text-ink/30"}>
                  {stage.label}
                </li>
              ))}
            </ol>
            <div aria-hidden className="relative h-0.5 w-full bg-edge">
              <div className="absolute inset-y-0 right-1/2 left-0 bg-brand" />
              <div className="absolute top-1/2 left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand shadow-[0_0_10px_0_#ff6500cc]" />
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:h-[500px] lg:grid-cols-[7fr_5fr]">
          <PhotoTile
            src="/images/the-seer/progress-design.jpg"
            alt="Headset components laid out on a dark desk under studio lighting"
            sizes="(min-width: 1024px) 760px, 100vw"
            className="h-[360px] lg:h-full"
          >
            <Badge>Design study</Badge>
          </PhotoTile>
          <div className="flex flex-col gap-6">
            <PhotoTile
              src="/images/the-seer/progress-testing.jpg"
              alt="Engineers testing headset prototypes in a lab"
              sizes="(min-width: 1024px) 536px, 100vw"
              className="h-[226px] shrink-0"
            >
              <Badge>Testing</Badge>
            </PhotoTile>
            <div className="grid h-[250px] grid-cols-2 gap-6">
              <PhotoTile
                src="/images/the-seer/progress-material.jpg"
                alt="Macro shot of matte carbon fibre with amber highlights"
                sizes="(min-width: 1024px) 256px, 50vw"
                className="h-full"
              >
                <Badge>Material detail</Badge>
              </PhotoTile>
              <PhotoTile
                src="/images/the-seer/progress-prototype.jpg"
                alt="A 3D-printed prototype of the headset frame"
                sizes="(min-width: 1024px) 256px, 50vw"
                className="h-full"
              >
                <Badge>Prototype</Badge>
              </PhotoTile>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
