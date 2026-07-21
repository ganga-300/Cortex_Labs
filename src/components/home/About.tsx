import Image from "next/image";
import { Reveal } from "@/components/shared/Reveal";

export const About = () => {
  return (
    <section className="py-[clamp(4rem,10vw,10rem)] bg-white">
      <div className="container mx-auto px-6 md:px-16 w-full max-w-[1400px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-[clamp(3rem,6vw,8rem)] items-start">
          <div>
            <Reveal>
              <span className="block font-heading font-medium text-xs tracking-[0.15em] uppercase text-orbit mb-6">
                Who We Are
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-heading font-bold text-[clamp(1.75rem,4vw,3.5rem)] leading-[1.1] tracking-[-0.02em] text-foreground">
                We're a digital agency obsessed with transforming how India's PC hardware businesses operate online.
              </h2>
            </Reveal>
          </div>
          <div className="pt-2">
            <Reveal delay={0.2}>
              <p className="text-[1.0625rem] leading-[1.8] text-[#555] font-light mb-6">
                Every local PC shop deserves more than a Facebook page and a phone number. We believe that with the right digital infrastructure, a store in Indore can compete with the biggest online retailers.
              </p>
              <p className="text-[1.0625rem] leading-[1.8] text-[#555] font-light">
                ORBIT was founded by a team of engineers and designers who grew up buying parts from local shops. We understand the industry because we've lived it. Now, we're building the tools to make these businesses thrive in the digital age.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.3} className="mt-[clamp(3rem,6vw,6rem)]">
          <div className="w-full relative aspect-[16/9] lg:aspect-auto lg:h-[600px] overflow-hidden bg-muted">
            <Image
              src="/images/workspace-dev.jpg"
              alt="Developer workspace with dual monitors and custom PC"
              fill
              sizes="100vw"
              className="object-cover grayscale-[0.3] hover:grayscale-0 transition-all duration-700 ease-out scale-105 hover:scale-100"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
};
