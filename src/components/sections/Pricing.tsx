import { PRICING_FEATURES } from "@/constants";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Container from "@/components/ui/Container";

export default function Pricing() {
  return (
    <section id="pricing" className="bg-white py-16 md:py-24" aria-label="Pricing Plans">
      <Container>
        {/* Header */}
        <AnimatedSection className="text-center mb-12">
          <span className="font-condensed font-bold text-xs tracking-[0.3em] text-[#f05a00] uppercase">
            SIMPLE TIERS
          </span>
          <h2 className="font-condensed font-black text-4xl md:text-5xl text-zinc-900 uppercase tracking-tight mt-2 leading-none">
            PRICING PLANS
          </h2>
        </AnimatedSection>

        {/* Pricing Table */}
        <AnimatedSection delay={150}>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse min-w-[600px]" role="table">
              {/* Header Row */}
              <thead>
                <tr>
                  <th className="bg-zinc-900 text-white font-condensed font-bold text-xs tracking-[0.2em] uppercase text-left py-4 px-6 w-[40%]">
                    WHAT&apos;S INCLUDED
                  </th>
                  <th className="bg-zinc-700 text-white font-condensed font-bold text-xs tracking-[0.2em] uppercase text-center py-4 px-6 w-[30%]">
                    SMALL SHOP
                  </th>
                  <th className="bg-zinc-700 text-white font-condensed font-bold text-xs tracking-[0.2em] uppercase text-center py-4 px-6 w-[30%]">
                    GROWTH PLAN
                  </th>
                </tr>
              </thead>
              <tbody>
                {PRICING_FEATURES.map((feature) => (
                  <tr key={feature.label} className="border-b border-zinc-200">
                    <td className="bg-zinc-100 font-condensed font-bold text-xs tracking-[0.15em] uppercase text-zinc-900 py-4 px-6">
                      {feature.label}
                    </td>
                    <td className="text-center font-condensed text-xs tracking-[0.1em] uppercase text-zinc-600 py-4 px-6">
                      {feature.small}
                    </td>
                    <td className={`text-center font-condensed text-xs tracking-[0.1em] uppercase py-4 px-6 ${feature.growthHighlight ? "text-[#f05a00] font-bold" : "text-zinc-600"}`}>
                      {feature.growth}
                    </td>
                  </tr>
                ))}

                {/* Pricing Row */}
                <tr>
                  <td className="bg-zinc-800 font-condensed font-bold text-sm tracking-[0.15em] uppercase text-white py-8 px-6">
                    MONTHLY SUBSCRIPTION
                  </td>
                  <td className="bg-zinc-50 text-center py-8 px-6">
                    <div className="flex flex-col items-center gap-1">
                      <span className="font-condensed font-black text-3xl md:text-4xl text-zinc-900 leading-none">
                        ₹2,499
                      </span>
                      <span className="font-condensed text-[10px] tracking-[0.15em] text-zinc-400 uppercase">
                        PER MONTH
                      </span>
                      <button
                        className="mt-3 border border-zinc-900 text-zinc-900 font-condensed font-bold text-[10px] tracking-[0.2em] uppercase px-6 py-2.5 hover:bg-zinc-900 hover:text-white transition-colors"
                        aria-label="Start Small plan at ₹2,499 per month"
                      >
                        START SMALL
                      </button>
                    </div>
                  </td>
                  <td className="bg-zinc-50 text-center py-8 px-6">
                    <div className="flex flex-col items-center gap-1">
                      <span className="font-condensed font-black text-3xl md:text-4xl text-[#f05a00] leading-none">
                        ₹7,499
                      </span>
                      <span className="font-condensed text-[10px] tracking-[0.15em] text-zinc-400 uppercase">
                        PER MONTH
                      </span>
                      <button
                        className="mt-3 bg-[#f05a00] text-white font-condensed font-bold text-[10px] tracking-[0.2em] uppercase px-8 py-2.5 hover:bg-[#d94f00] transition-colors"
                        aria-label="Go Pro plan at ₹7,499 per month"
                      >
                        GO PRO
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </AnimatedSection>
      </Container>

      {/* Bottom accent line */}
      <Container>
        <div className="mt-16 border-t border-zinc-200" />
      </Container>
    </section>
  );
}
