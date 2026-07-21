import Image from "next/image";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Section from "@/components/ui/Section";

export default function Results() {
  return (
    <Section id="results" label="System Output">
      {/* Header - Centered */}
      <div className="flex flex-col items-center text-center mb-20">
        <AnimatedSection>
          <span className="eyebrow mb-6 block">PROVEN DEPLOYMENTS</span>
          <h2 className="heading-heavy text-[56px] md:text-[80px] text-zinc-900 leading-[1]">
            SYSTEM OUTPUT
          </h2>
        </AnimatedSection>
      </div>

      {/* Industrial Bento Grid - Centered Inner Width */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 auto-rows-[300px] max-w-6xl mx-auto w-full px-6">
        
        {/* +140% Stat Block */}
        <div className="md:col-span-4 md:row-span-1">
          <AnimatedSection className="h-full">
            <div className="bg-[#111111] h-full p-12 flex flex-col justify-end relative overflow-hidden group">
              <span className="font-condensed font-bold text-[11px] tracking-[0.3em] text-zinc-600 uppercase mb-6 block italic">
                PERFORMANCE METRIC
              </span>
              <span className="heading-heavy text-[64px] md:text-[84px] text-white leading-none tracking-tighter">
                +140%
              </span>
              <p className="font-condensed font-bold text-[12px] tracking-[0.1em] text-zinc-500 uppercase mt-6 leading-relaxed">
                Conversion lift for premium custom builds.
              </p>
            </div>
          </AnimatedSection>
        </div>

        {/* Cooler Image */}
        <div className="md:col-span-4 md:row-span-2">
          <AnimatedSection delay={150} className="h-full">
            <div className="relative h-full border border-zinc-100 overflow-hidden shadow-2xl">
              <Image
                src="/images/cooler.jpg"
                alt="Orbit Hardware Systems"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-110 hover:scale-100"
              />
            </div>
          </AnimatedSection>
        </div>

        {/* Results Mobo Image */}
        <div className="md:col-span-4 md:row-span-3">
          <AnimatedSection delay={300} className="h-full">
            <div className="relative h-full border border-zinc-100 overflow-hidden shadow-2xl">
              <Image
                src="/images/result-mobo.jpg"
                alt="Motherboard Architecture"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              />
              <div className="absolute bottom-12 left-12 z-10">
                <span className="font-condensed font-bold text-[13px] tracking-[0.2em] text-white bg-[#FF5500] px-5 py-3 uppercase italic">
                  ORBIT // CORE 1.0
                </span>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Devices Image */}
        <div className="md:col-span-4 md:row-span-2">
          <AnimatedSection delay={450} className="h-full">
            <div className="relative h-full border border-zinc-100 overflow-hidden shadow-2xl">
              <Image
                src="/images/devices.jpg"
                alt="Responsive Systems"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              />
            </div>
          </AnimatedSection>
        </div>

        {/* Orange Sync Latency block */}
        <div className="md:col-span-4 md:row-span-1">
          <AnimatedSection delay={600} className="h-full">
            <div className="bg-[#FF5500] h-full p-12 flex flex-col justify-end group overflow-hidden">
              <span className="font-condensed font-bold text-[11px] tracking-[0.3em] text-white/60 uppercase mb-6 block italic">
                SYNC LATENCY
              </span>
              <span className="heading-heavy text-[64px] md:text-[84px] text-white leading-none tracking-tighter">
                0.2s
              </span>
              <p className="font-condensed font-bold text-[12px] tracking-[0.1em] text-white/80 uppercase mt-6 leading-relaxed">
                Global heartbeat infrastructure.
              </p>
            </div>
          </AnimatedSection>
        </div>

        {/* ₹42M Stat Block */}
        <div className="md:col-span-4 md:row-span-1">
          <AnimatedSection delay={750} className="h-full">
            <div className="bg-[#111111] h-full p-12 flex flex-col justify-end">
              <span className="font-condensed font-bold text-[11px] tracking-[0.3em] text-zinc-600 uppercase mb-6 block italic">
                VOLUME SCALED
              </span>
              <span className="heading-heavy text-[64px] md:text-[84px] text-white leading-none tracking-tighter">
                ₹42M
              </span>
              <p className="font-condensed font-bold text-[12px] tracking-[0.1em] text-zinc-500 uppercase mt-6 leading-relaxed">
                GMV managed via Orbit Core API.
              </p>
            </div>
          </AnimatedSection>
        </div>

      </div>
    </Section>
  );
}
