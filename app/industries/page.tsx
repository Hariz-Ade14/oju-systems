import type { Metadata } from "next";
import { SiteFooter } from "../_components/site-footer";
import { SiteNav } from "../_components/site-nav";
import { IndustriesCta } from "./_components/cta";
import { IndustriesHero } from "./_components/hero";
import { IndustriesIntro } from "./_components/intro";
import { Sectors } from "./_components/sectors";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Spatial computing offers new ways to communicate, demonstrate and experience ideas across real estate, retail, media, education, healthcare and marketing.",
};

export default function IndustriesPage() {
  return (
    <>
      <SiteNav current="Industries" />
      <main className="flex flex-col">
        <IndustriesHero />
        <IndustriesIntro />
        <Sectors />
        <IndustriesCta />
      </main>
      <SiteFooter />
    </>
  );
}
