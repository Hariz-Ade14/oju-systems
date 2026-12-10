import type { Metadata } from "next";
import { SiteFooter } from "../_components/site-footer";
import { SiteNav } from "../_components/site-nav";
import { Audiences } from "./_components/audiences";
import { PossibilitiesCta } from "./_components/cta";
import { PossibilitiesHero } from "./_components/hero";
import { MoreThanOneWay } from "./_components/more-than-one-way";
import { UseCases } from "./_components/use-cases";

export const metadata: Metadata = {
  title: "Possibilities",
  description:
    "From immersive product presentations to interactive storytelling, spatial computing opens up new ways to create, experience, communicate and connect.",
};

export default function PossibilitiesPage() {
  return (
    <>
      <SiteNav current="Possibilities" />
      <main className="flex flex-col">
        <PossibilitiesHero />
        <MoreThanOneWay />
        <UseCases />
        <Audiences />
        <PossibilitiesCta />
      </main>
      <SiteFooter />
    </>
  );
}
