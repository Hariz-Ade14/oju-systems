import type { Metadata } from "next";
import { SiteFooter } from "../_components/site-footer";
import { SiteNav } from "../_components/site-nav";
import { Beliefs } from "./_components/beliefs";
import { BeyondTheDevice } from "./_components/beyond-the-device";
import { AboutCta } from "./_components/cta";
import { AboutHero } from "./_components/hero";
import { Vision } from "./_components/vision";
import { WhyWeExist } from "./_components/why-we-exist";

export const metadata: Metadata = {
  title: "About",
  description:
    "Oju believes access shapes possibility. We're building hardware, software, experiences and infrastructure to make spatial computing part of everyday life.",
};

export default function AboutPage() {
  return (
    <>
      <SiteNav current="About" />
      <main className="flex flex-col">
        <AboutHero />
        <WhyWeExist />
        <Beliefs />
        <BeyondTheDevice />
        <Vision />
        <AboutCta />
      </main>
      <SiteFooter />
    </>
  );
}
