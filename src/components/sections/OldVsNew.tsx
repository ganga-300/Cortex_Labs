import { OLD_WAY_ITEMS, NEW_WAY_ITEMS } from "@/constants";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";

export default function OldVsNew() {
  return (
    <Section id="comparison" label="Current vs Future comparison" className="!p-0 overflow-hidden" fullWidth>
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-[800px]">

        {/* Current State - Dark Panel */}
        <div className="bg-[#111111] relative h-full flex flex-col justify-end overflow-hidden py-32 group">
          {/* Ghost Number 01 */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-[0.02]">
            <span className="heading-heavy text-[500px] md:text-[800px] text-white select-none">01</span>
          </div>

          <Container className="relative z-10 flex justify-center md:justify-end lg:pr-20">
            <AnimatedSection className="max-w-md w-full">
              <span className="eyebrow !text-zinc-600 mb-8 block font-bold italic tracking-[0.5em]">PHASE_01 // LEGACY</span>
              <h3 className="heading-heavy text-[56px] md:text-[80px] text-white mb-20 leading-[0.95] tracking-tighter">
                OFFLINE<br />STRUGGLE
              </h3>

              <div className="flex flex-col gap-16">
                {OLD_WAY_ITEMS.map((item, i) => (
                  <div key={item.title} className="border-l-[1.5px] border-zinc-800 pl-10 group/item">
                    <h4 className="font-condensed font-bold text-[14px] tracking-[0.3em] text-zinc-400 uppercase group-hover/item:text-white transition-colors">
                      {item.title}
                    </h4>
                    <p className="font-condensed font-medium text-[12px] tracking-[0.1em] text-zinc-600 uppercase mt-4 leading-relaxed group-hover/item:text-zinc-500 transition-colors">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </Container>
        </div>

        {/* Transformed State - Light Panel */}
        <div className="bg-white relative h-full flex flex-col justify-end overflow-hidden py-32 border-t md:border-t-0 md:border-l border-zinc-50 group">
          {/* Ghost Number 02 */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-[0.03]">
            <span className="heading-heavy text-[500px] md:text-[800px] text-zinc-900 select-none">02</span>
          </div>

          <Container className="relative z-10 flex justify-center md:justify-start lg:pl-20">
            <AnimatedSection delay={200} className="max-w-md w-full">
              <span className="eyebrow mb-8 block font-bold italic tracking-[0.5em]">PHASE_02 // ORBIT</span>
              <h3 className="heading-heavy text-[56px] md:text-[80px] text-zinc-900 mb-20 leading-[0.95] tracking-tighter">
                DIGITAL<br />SCALE
              </h3>

              <div className="flex flex-col gap-16">
                {NEW_WAY_ITEMS.map((item, i) => (
                  <div key={item.title} className="border-l-[1.5px] border-zinc-100 pl-10 group/item">
                    <h4 className="font-condensed font-bold text-[14px] tracking-[0.3em] text-zinc-500 uppercase group-hover/item:text-zinc-900 transition-colors">
                      {item.title}
                    </h4>
                    <p className="font-condensed font-medium text-[12px] tracking-[0.1em] text-zinc-400 uppercase mt-4 leading-relaxed group-hover/item:text-zinc-500 transition-colors">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </Container>
        </div>

      </div>
    </Section>
  );
}
