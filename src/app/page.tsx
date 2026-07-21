import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/shared/Marquee";
import { About } from "@/components/home/About";
import { WhyOrbit } from "@/components/home/WhyOrbit";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { Process } from "@/components/home/Process";
import { Team } from "@/components/home/Team";
import { PricingPreview } from "@/components/home/PricingPreview";
import { Testimonials } from "@/components/home/Testimonials";
import { CTA } from "@/components/home/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <WhyOrbit />
      <ServicesPreview />
      <Process />
      <Team />
      <PricingPreview />
      <Testimonials />
      <CTA />
    </>
  );
}
