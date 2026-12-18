import { Apply } from "@/components/Apply";
import { Countdown } from "@/components/Countdown";
import { Faq } from "@/components/Faq";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Keynote } from "@/components/Keynote";
import { Schedule } from "@/components/Schedule";
import { SiteShell } from "@/components/SiteShell";
import { Sponsors } from "@/components/Sponsors";
import { Tracks } from "@/components/Tracks";

export default function Home() {
  return (
    <SiteShell>
      <Hero />
      <Countdown />
      <Gallery />
      <Tracks />
      <Sponsors />
      <Keynote />
      <Schedule />
      <Faq />
      <Apply />
    </SiteShell>
  );
}
