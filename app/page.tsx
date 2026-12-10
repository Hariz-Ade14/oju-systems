import { AccessGap } from "./_components/access-gap";
import { ClosingCta } from "./_components/closing-cta";
import { Hero } from "./_components/hero";
import { Industries } from "./_components/industries";
import { Introducing } from "./_components/introducing";
import { Possibilities } from "./_components/possibilities";
import { SiteFooter } from "./_components/site-footer";
import { SiteNav } from "./_components/site-nav";
import { TheSeer } from "./_components/the-seer";

export default function Home() {
  return (
    <>
      <SiteNav current="Home" />
      <main className="flex flex-col">
        <Hero />
        <AccessGap />
        <Possibilities />
        <Introducing />
        <TheSeer />
        <Industries />
        <ClosingCta />
      </main>
      <SiteFooter />
    </>
  );
}
