import Image from "next/image";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Container from "@/components/ui/Container";

export default function Results() {
  return (
    <section id="results" className="bg-white py-16 md:py-24" aria-label="Real Results">
      <Container>
        {/* Header */}
        <AnimatedSection>
          <span className="font-condensed font-bold text-xs tracking-[0.3em] text-[#f05a00] uppercase">
            OUR WORK
          </span>
          <h2 className="font-condensed font-black text-4xl md:text-5xl text-zinc-900 uppercase tracking-tight mt-2 leading-none">
            REAL RESULTS
          </h2>
        </AnimatedSection>

        {/* Bento Grid */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {/* +140% stat card */}
          <AnimatedSection delay={0} className="col-span-1">
            <div className="bg-zinc-900 rounded-lg p-6 md:p-8 aspect-square md:aspect-auto md:h-[220px] flex flex-col justify-end">
              <span className="font-condensed font-black text-4xl md:text-5xl text-[#f05a00] leading-none">
                +140%
              </span>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                More sales for gaming shops after going online.
              </p>
            </div>
          </AnimatedSection>

          {/* PC Cooler image */}
          <AnimatedSection delay={80} className="col-span-1">
            <div className="relative rounded-lg overflow-hidden aspect-square md:aspect-auto md:h-[220px]">
              <Image
                src="/images/cooler.jpg"
                alt="RGB PC cooling fan — gaming hardware"
                fill
                sizes="(max-width: 768px) 50vw, 280px"
                className="object-cover"
                loading="lazy"
              />
            </div>
          </AnimatedSection>

          {/* Motherboard closeup */}
          <AnimatedSection delay={160} className="col-span-1 hidden md:block">
            <div className="relative rounded-lg overflow-hidden h-[220px]">
              <Image
                src="/images/result-mobo.jpg"
                alt="Close-up of motherboard components"
                fill
                sizes="280px"
                className="object-cover"
                loading="lazy"
              />
            </div>
          </AnimatedSection>

          {/* Dashboard/devices image */}
          <AnimatedSection delay={200} className="col-span-1">
            <div className="relative rounded-lg overflow-hidden aspect-square md:aspect-auto md:h-[220px]">
              <Image
                src="/images/devices.jpg"
                alt="Responsive dashboard on multiple devices"
                fill
                sizes="(max-width: 768px) 50vw, 280px"
                className="object-cover"
                loading="lazy"
              />
            </div>
          </AnimatedSection>

          {/* Instant stat card */}
          <AnimatedSection delay={280} className="col-span-1">
            <div className="bg-[#f05a00] rounded-lg p-6 md:p-8 aspect-square md:aspect-auto md:h-[220px] flex flex-col justify-end">
              <span className="font-condensed font-black text-3xl md:text-4xl text-white leading-none">
                Instant
              </span>
              <p className="text-xs text-orange-100 mt-2 leading-relaxed">
                Stock updates instantly on your website.
              </p>
            </div>
          </AnimatedSection>

          {/* ₹4.2Cr stat */}
          <AnimatedSection delay={360} className="col-span-1 hidden md:block">
            <div className="bg-zinc-100 rounded-lg p-6 md:p-8 h-[220px] flex flex-col justify-end">
              <span className="font-condensed font-black text-4xl md:text-5xl text-zinc-900 leading-none">
                ₹4.2Cr
              </span>
              <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                Total sales managed for our partners.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
