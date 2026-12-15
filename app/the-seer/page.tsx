import type { Metadata } from "next";
import { SiteFooter } from "../_components/site-footer";
import { SiteNav } from "../_components/site-nav";
import { Ecosystem } from "./_components/ecosystem";
import { Experience } from "./_components/experience";
import { SeerHero } from "./_components/hero";
import { PracticalAccess } from "./_components/practical-access";
import { Progress } from "./_components/progress";
import { Waitlist } from "./_components/waitlist";

export const metadata: Metadata = {
  title: "The Seer",
  description:
    "Meet The Seer: a smartphone-powered headset being developed to bring immersive experiences closer to more people. Join the waitlist.",
};

export default function TheSeerPage() {
  return (
    <>
      <SiteNav current="The Seer" />
      <main className="flex flex-col">
        <SeerHero />
        <Experience />
        <PracticalAccess />
        <Progress />
        <Ecosystem />
        <Waitlist />
      </main>
      <SiteFooter />
    </>
  );
}
