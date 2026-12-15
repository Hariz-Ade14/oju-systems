import Image from "next/image";
import { SeerEyebrow } from "./shared";
import { WaitlistForm } from "./waitlist-form";

export function Waitlist() {
  return (
    <section
      id="waitlist"
      className="relative overflow-hidden bg-coal px-6 py-24 md:px-[60px] lg:py-[120px]"
    >
      <div
        aria-hidden
        className="absolute -right-[300px] -bottom-[300px] size-[600px] rounded-full bg-brand/5 blur-[150px]"
      />
      <div className="relative mx-auto grid max-w-[1320px] items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <div className="flex flex-col gap-4">
          <SeerEyebrow>Join the Waitlist</SeerEyebrow>
          <h2 className="font-display text-4xl leading-[1.1] font-bold text-ink uppercase md:text-[56px]">
            Be among the first to experience the Seer.
          </h2>
          <p className="pt-4 text-lg leading-8 text-ink/70 md:text-xl">
            Register your interest and stay updated as we move closer to bringing The Seer to more
            people.
          </p>
          <p className="flex items-center gap-3 pt-8 font-tech text-xs leading-[18px] text-ink/40">
            <Image src="/images/the-seer/icon-shield.svg" alt="" width={14} height={14} />
            Updates only. No spam. Secure data handling.
          </p>
        </div>

        <div className="flex flex-col gap-10 rounded-[40px] border border-hairline bg-edge p-8 shadow-[0_25px_50px_-12px_#00000040] md:p-12">
          <div className="mx-auto flex h-20 w-[120px] items-center justify-center rounded-2xl border border-edge bg-black/40">
            <Image
              src="/images/the-seer/waitlist-thumbnail.jpg"
              alt=""
              width={63}
              height={63}
              className="object-cover"
            />
          </div>
          <WaitlistForm />
        </div>
      </div>
    </section>
  );
}
