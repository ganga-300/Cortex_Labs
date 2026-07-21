import { SERVICES } from "@/constants";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Section from "@/components/ui/Section";

export default function Services() {
  return (
    <Section id="services" label="Operational Ledger">
      {/* Header Row - Centered */}
      <div className="flex flex-col items-center text-center mb-24">
        <AnimatedSection>
          <span className="eyebrow mb-6 block">SYSTEM CAPABILITIES</span>
          <h2 className="heading-heavy text-[56px] md:text-[80px] text-zinc-900">
            OPERATIONAL LEDGER
          </h2>
        </AnimatedSection>
        
        <AnimatedSection delay={100} className="max-w-[500px] mt-8">
          <p className="font-condensed font-bold text-[11px] tracking-[0.25em] text-zinc-400 uppercase leading-relaxed">
            ARCHITECTURE VERSION 4.8.2 // PROTOCOL OPTIMIZED FOR HARDWARE RETAIL CLUSTERS AND CUSTOM BUILD LOGISTICS.
          </p>
        </AnimatedSection>
      </div>

      {/* Industrial Row Layout - Centered with consistent width */}
      <div className="flex flex-col border-t border-zinc-900 max-w-5xl mx-auto w-full">
        {SERVICES.map((service, i) => (
          <AnimatedSection key={service.title} delay={i * 150}>
            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_2fr_1.2fr] items-center py-16 border-b border-zinc-100 gap-10 lg:gap-20 px-4">
              {/* Title */}
              <h3 className="heading-heavy text-2xl md:text-3xl text-zinc-900">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-base text-zinc-500 font-medium leading-relaxed max-w-md">
                {service.description}
              </p>

              {/* Stat Block */}
              <div className="lg:text-right flex flex-col items-start lg:items-end">
                <span className="heading-heavy text-4xl md:text-5xl text-[#FF5500] leading-none">
                  {service.badge}
                </span>
                <span className="font-condensed font-bold text-[10px] tracking-[0.3em] text-zinc-300 uppercase mt-3">
                  {service.badgeSub}
                </span>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </Section>
  );
}
