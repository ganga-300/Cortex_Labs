import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function Hero() {
  return (
    <section
      id="hero"
      className="bg-white overflow-hidden pt-12 md:pt-24 lg:pt-36"
      aria-label="Hero — Orbit"
    >
      <Container className="pb-24 md:pb-40">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32 items-center">
          
          {/* Left Column — Content */}
          <div className="flex flex-col relative z-10">
            <AnimatedSection>
              <h1 className="heading-heavy flex flex-col">
                <span className="relative text-[72px] sm:text-[90px] md:text-[110px] lg:text-[140px] text-[#EBEBEB] leading-[0.8] w-fit">
                  SELL
                  <br />
                  HARDWARE.
                  <span 
                    className="absolute left-0 top-[28%] w-[105%] h-[1.5px] md:h-[2px] bg-[#D1D1D1]" 
                    aria-hidden="true" 
                  />
                </span>

                <span className="text-[64px] sm:text-[80px] md:text-[100px] lg:text-[130px] text-zinc-900 leading-[0.9] mt-4">
                  WE<br />
                  HANDLE<br />
                  THE
                </span>

                <span className="orange-highlight text-[64px] sm:text-[80px] md:text-[100px] lg:text-[130px] px-6 py-2 mt-4 w-fit italic">
                  SOFTWARE
                </span>
              </h1>
            </AnimatedSection>

            <AnimatedSection delay={200} className="mt-16 max-w-md">
              <p className="text-lg md:text-xl text-zinc-500 font-medium leading-relaxed">
                The high-performance infrastructure for PC vendors. 
                AI-driven inventory sync, automated compatibility, and national scale.
              </p>

              <div className="mt-16 flex flex-wrap gap-8 items-center">
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-6 bg-[#111111] text-white font-condensed font-bold text-[14px] tracking-[0.25em] px-14 py-7 hover:bg-[#FF5500] transition-all uppercase group italic"
                >
                  INITIALIZE PROJECT
                  <span className="transition-transform group-hover:translate-x-2" aria-hidden="true">
                    →
                  </span>
                </Link>
              </div>
            </AnimatedSection>
          </div>

          {/* Right Column — Media */}
          <div className="relative flex justify-center lg:justify-end">
            <AnimatedSection delay={400}>
              <div className="relative z-10 p-8 bg-white border-[3px] border-[#111111] shadow-[40px_40px_0px_rgba(240,240,240,1)] max-w-[520px] w-full aspect-square">
                <div className="relative w-full h-full overflow-hidden">
                  <Image
                    src="/images/motherboard.jpg"
                    alt="Orbit Hardware Systems"
                    fill
                    sizes="(max-width: 1024px) 100vw, 520px"
                    className="object-cover grayscale"
                    priority
                  />
                  <div className="absolute top-6 right-8 text-[11px] font-condensed font-bold text-white/30 tracking-[0.4em] uppercase pointer-events-none">
                    ORBIT // CORE_SYS
                  </div>
                </div>
              </div>
            </AnimatedSection>
            
            <div 
              className="absolute -top-16 -right-16 w-[130%] h-[130%] border border-zinc-50 rounded-full -z-10 pointer-events-none" 
              aria-hidden="true"
            />
          </div>
        </div>
      </Container>

      {/* Hardware Partners Bar */}
      <div className="border-t border-b border-zinc-100 py-16 bg-[#FAFAFA]">
        <Container className="flex flex-wrap items-center justify-center gap-16 md:gap-32">
          <span className="font-condensed font-bold text-[11px] tracking-[0.5em] text-zinc-400 uppercase italic">
            STRATEGIC PARTNERS:
          </span>
          <div className="flex items-center gap-16 md:gap-32">
            {["ASUS", "MSI", "GIGABYTE"].map((brand) => (
              <span key={brand} className="font-condensed font-bold text-3xl md:text-5xl text-zinc-200 uppercase tracking-tighter hover:text-[#FF5500] transition-colors cursor-default select-none">
                {brand}
              </span>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
