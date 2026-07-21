import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/shared/Reveal";

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex items-center pt-[72px] overflow-hidden bg-white">
      <div className="container mx-auto px-6 md:px-16 w-full max-w-[1400px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center py-12 md:py-24">
          <div className="relative z-10">
            <h1 className="font-heading font-bold text-[clamp(2.5rem,8vw,7.5rem)] leading-[0.92] tracking-[-0.04em] text-foreground uppercase">
              <Reveal delay={0}>
                <span className="block overflow-hidden">Your Store</span>
              </Reveal>
              <Reveal delay={0.1}>
                <span className="block overflow-hidden">Deserves More</span>
              </Reveal>
              <Reveal delay={0.2}>
                <span className="block overflow-hidden">Than Just</span>
              </Reveal>
              <Reveal delay={0.3}>
                <span className="block overflow-hidden">
                  A <span className="text-orbit italic">WhatsApp</span>
                </span>
              </Reveal>
              <Reveal delay={0.4}>
                <span className="block overflow-hidden">Number</span>
              </Reveal>
            </h1>
            <Reveal delay={0.4} direction="up">
              <p className="mt-8 md:mt-12 text-base md:text-xl leading-[1.7] text-muted-foreground font-light max-w-[460px]">
                We build premium digital experiences—websites, AI systems, and automation tools—designed exclusively for PC hardware businesses across India.
              </p>
            </Reveal>
            <Reveal delay={0.5} direction="up">
              <div className="mt-8 md:mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 px-10 py-4 bg-orbit text-white font-heading font-semibold text-[0.8125rem] tracking-[0.1em] uppercase hover:bg-orbit-dark hover:-translate-y-[1px] transition-all duration-300 group"
                >
                  Start Your Project
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
                <Link
                  href="/case-studies"
                  className="inline-flex items-center gap-2 font-heading font-semibold text-[0.8125rem] tracking-[0.1em] uppercase text-foreground hover:text-orbit relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1.5px] after:bg-orbit hover:after:w-full after:transition-all after:duration-400 group"
                >
                  View Our Work
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </Reveal>
          </div>
          
          <Reveal delay={0.2} direction="left" className="relative z-0 h-full w-full">
            <div className="relative w-full aspect-[3/4] md:aspect-auto md:h-full min-h-[400px] overflow-hidden">
              <Image
                src="/images/hero-hardware.jpg"
                alt="Premium PC hardware"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-out"
              />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.4} direction="up">
          <div className="absolute bottom-8 right-6 md:right-16 flex gap-8 md:gap-16">
            <div className="text-right">
              <div className="font-heading font-bold text-[clamp(2rem,3.5vw,3.5rem)] text-foreground tracking-[-0.03em]">
                40+
              </div>
              <div className="text-xs font-normal text-[#888] tracking-[0.05em] uppercase mt-1">
                Stores Transformed
              </div>
            </div>
            <div className="text-right hidden sm:block">
              <div className="font-heading font-bold text-[clamp(2rem,3.5vw,3.5rem)] text-foreground tracking-[-0.03em]">
                12+
              </div>
              <div className="text-xs font-normal text-[#888] tracking-[0.05em] uppercase mt-1">
                Cities Across India
              </div>
            </div>
            <div className="text-right hidden md:block">
              <div className="font-heading font-bold text-[clamp(2rem,3.5vw,3.5rem)] text-foreground tracking-[-0.03em]">
                98%
              </div>
              <div className="text-xs font-normal text-[#888] tracking-[0.05em] uppercase mt-1">
                Client Retention
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
