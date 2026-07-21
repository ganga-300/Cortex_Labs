import { PRICING_FEATURES } from "@/constants";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Section from "@/components/ui/Section";

export default function Pricing() {
  return (
    <Section id="pricing" label="System Configuration" className="bg-[#F4F4F4]">
      {/* Header - Centered */}
      <div className="flex flex-col items-center text-center mb-24">
        <AnimatedSection>
          <span className="eyebrow mb-6 block">SCALABLE TIERS</span>
          <h2 className="heading-heavy text-[56px] md:text-[80px] text-zinc-900">
            SYSTEM CONFIGURATION
          </h2>
        </AnimatedSection>
      </div>

      {/* Industrial Pricing Table - Centered with consistent width */}
      <div className="max-w-5xl mx-auto w-full px-4">
        <AnimatedSection delay={200}>
          <div className="overflow-hidden border-2 border-[#111111] bg-white shadow-2xl">
            <table className="w-full border-collapse" role="table">
              <thead>
                <tr className="bg-[#111111]">
                  <th className="py-10 px-10 text-left border-r border-zinc-800 w-1/3">
                    <span className="font-condensed font-bold text-[13px] tracking-[0.2em] text-white uppercase">ARCHITECTURE</span>
                  </th>
                  <th className="py-10 px-10 text-center border-r border-zinc-800 w-1/3">
                    <span className="font-condensed font-bold text-[13px] tracking-[0.2em] text-white uppercase">BASIC NODE</span>
                  </th>
                  <th className="py-10 px-10 text-center w-1/3">
                    <span className="font-condensed font-bold text-[13px] tracking-[0.2em] text-white uppercase">ORBIT PRO</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {PRICING_FEATURES.map((feature) => (
                  <tr key={feature.label} className="group hover:bg-zinc-50 transition-colors">
                    <td className="py-10 px-10 border-r border-zinc-100">
                      <span className="font-condensed font-bold text-[11px] tracking-[0.15em] text-zinc-400 uppercase group-hover:text-zinc-900 transition-colors">{feature.label}</span>
                    </td>
                    <td className="py-10 px-10 text-center border-r border-zinc-100">
                      <span className="font-condensed font-bold text-[13px] text-zinc-900 uppercase tracking-wide">{feature.small}</span>
                    </td>
                    <td className="py-10 px-10 text-center">
                      <span className={`font-condensed font-bold text-[13px] uppercase tracking-wide ${feature.growthHighlight ? "text-[#FF5500]" : "text-zinc-900"}`}>
                        {feature.growth}
                      </span>
                    </td>
                  </tr>
                ))}
                
                {/* Extra Row */}
                <tr className="group hover:bg-zinc-50 transition-colors">
                  <td className="py-10 px-10 border-r border-zinc-100">
                    <span className="font-condensed font-bold text-[11px] tracking-[0.15em] text-zinc-400 uppercase group-hover:text-zinc-900 transition-colors">INVENTORY HEARTBEAT</span>
                  </td>
                  <td className="py-10 px-10 text-center border-r border-zinc-100">
                    <span className="font-condensed font-bold text-[13px] text-zinc-900 uppercase tracking-wide">15 MIN INTERVALS</span>
                  </td>
                  <td className="py-10 px-10 text-center">
                    <span className="font-condensed font-bold text-[13px] text-[#FF5500] uppercase tracking-wide">REAL-TIME SYNC</span>
                  </td>
                </tr>

                {/* Maintenance Cost Footer */}
                <tr className="bg-[#111111]">
                  <td className="py-16 px-10 border-r border-zinc-800">
                    <span className="heading-heavy text-3xl md:text-4xl text-white">MAINTENANCE</span>
                  </td>
                  <td className="py-16 px-10 text-center border-r border-zinc-800">
                    <div className="flex flex-col items-center">
                      <span className="heading-heavy text-4xl md:text-5xl text-white leading-none">₹2,499</span>
                      <span className="font-condensed font-bold text-[11px] tracking-[0.2em] text-zinc-600 uppercase mt-3 italic">PER CYCLE</span>
                      <button className="mt-10 bg-white text-zinc-900 font-condensed font-bold text-[12px] tracking-[0.25em] px-12 py-5 uppercase hover:bg-[#FF5500] hover:text-white transition-all">
                        INITIALIZE
                      </button>
                    </div>
                  </td>
                  <td className="py-16 px-10 text-center">
                    <div className="flex flex-col items-center">
                      <span className="heading-heavy text-4xl md:text-5xl text-[#FF5500] leading-none">₹7,499</span>
                      <span className="font-condensed font-bold text-[11px] tracking-[0.2em] text-zinc-600 uppercase mt-3 italic">PER CYCLE</span>
                      <button className="mt-10 bg-[#FF5500] text-white font-condensed font-bold text-[12px] tracking-[0.25em] px-12 py-5 uppercase hover:bg-white hover:text-[#111111] transition-all">
                        DEPLOY PRO
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </AnimatedSection>
      </div>
    </Section>
  );
}
