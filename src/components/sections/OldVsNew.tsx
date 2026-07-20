import { OLD_WAY_ITEMS, NEW_WAY_ITEMS } from "@/constants";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Container from "@/components/ui/Container";

export default function OldVsNew() {
  return (
    <section className="py-0" aria-label="Old way versus new way comparison">
      <AnimatedSection>
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 min-h-[420px] overflow-hidden">
            {/* The Old Way — Dark */}
            <div className="bg-[#1e1e1e] relative p-8 md:p-12 flex flex-col justify-end">
              {/* Large ghost text */}
              <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
                <span className="font-condensed font-black text-[120px] md:text-[160px] text-zinc-800/30 uppercase leading-none select-none tracking-tight">
                  OLD
                </span>
              </div>

              <div className="relative z-10">
                <span className="font-condensed font-bold text-[10px] tracking-[0.3em] text-[#f05a00] uppercase">
                  CURRENT WAY
                </span>
                <h3 className="font-condensed font-black text-3xl md:text-4xl text-white uppercase tracking-tight mt-1 mb-8 leading-none">
                  THE OLD WAY
                </h3>

                <div className="flex flex-col gap-5">
                  {OLD_WAY_ITEMS.map((item) => (
                    <div key={item.title} className="border-l-2 border-zinc-600 pl-4">
                      <h4 className="font-condensed font-bold text-sm tracking-widest text-white uppercase">
                        {item.title}
                      </h4>
                      <p className="font-condensed text-[10px] tracking-[0.15em] text-zinc-500 uppercase mt-1">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* The New Way — Light */}
            <div className="bg-zinc-100 relative p-8 md:p-12 flex flex-col justify-end">
              {/* Large ghost text */}
              <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
                <span className="font-condensed font-black text-[100px] md:text-[140px] text-zinc-200 uppercase leading-none select-none tracking-tight">
                  NEW
                </span>
              </div>

              <div className="relative z-10">
                <span className="font-condensed font-bold text-[10px] tracking-[0.3em] text-[#f05a00] uppercase">
                  WITH TITANIUM.AI
                </span>
                <h3 className="font-condensed font-black text-3xl md:text-4xl text-zinc-900 uppercase tracking-tight mt-1 mb-8 leading-none">
                  THE NEW WAY
                </h3>

                <div className="flex flex-col gap-5">
                  {NEW_WAY_ITEMS.map((item) => (
                    <div key={item.title} className="border-l-2 border-zinc-300 pl-4">
                      <h4 className="font-condensed font-bold text-sm tracking-widest text-zinc-900 uppercase">
                        {item.title}
                      </h4>
                      <p className="font-condensed text-[10px] tracking-[0.15em] text-zinc-500 uppercase mt-1">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </AnimatedSection>
    </section>
  );
}
