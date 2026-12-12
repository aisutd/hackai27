import { Apply } from "@/components/Apply";
import { Countdown } from "@/components/Countdown";
import { Faq } from "@/components/Faq";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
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
      <Schedule />
      <Faq />
      <Apply />
    </SiteShell>
  );
}
