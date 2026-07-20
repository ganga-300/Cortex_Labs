import { SERVICES } from "@/constants";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Container from "@/components/ui/Container";

export default function Services() {
  return (
    <section id="services" className="bg-white py-16 md:py-24" aria-label="Our Services">
      <Container>
        {/* Header */}
        <AnimatedSection>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <span className="font-condensed font-bold text-xs tracking-[0.3em] text-[#f05a00] uppercase">
                OUR SERVICES
              </span>
              <h2 className="font-condensed font-black text-4xl md:text-5xl lg:text-[56px] text-zinc-900 uppercase tracking-tight mt-2 leading-none">
                WHAT WE DO FOR YOU
              </h2>
            </div>
            <p className="text-xs tracking-widest text-zinc-400 font-condensed uppercase text-right max-w-[280px]">
              WE HANDLE ALL THE TECHNICAL WORK SO YOU CAN FOCUS ON SELLING PCS AND COMPONENTS.
            </p>
          </div>
        </AnimatedSection>

        {/* Divider */}
        <div className="border-t border-zinc-200 mb-8" />

        {/* Service Rows */}
        <div className="flex flex-col">
          {SERVICES.map((service, i) => (
            <AnimatedSection key={service.title} delay={i * 120}>
              <div className="flex flex-col md:flex-row md:items-center py-6 border-b border-zinc-200 gap-4 md:gap-8">
                {/* Service Title */}
                <h3 className="font-condensed font-black text-xl md:text-2xl tracking-tight text-zinc-900 uppercase min-w-[200px] shrink-0">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-zinc-500 leading-relaxed flex-1 max-w-md">
                  {service.description}
                </p>

                {/* Badge */}
                <div className="text-right shrink-0 min-w-[140px]">
                  <span className="font-condensed font-black text-2xl md:text-3xl text-[#f05a00] italic leading-none block">
                    {service.badge}
                  </span>
                  <span className="font-condensed text-[10px] tracking-[0.2em] text-zinc-400 uppercase block mt-1">
                    {service.badgeSub}
                  </span>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </Container>

      <Container>
        <div className="mt-16 border-t-2 border-[#f05a00]" />
      </Container>
    </section>
  );
}
