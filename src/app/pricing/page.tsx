import type { Metadata } from "next";
import { Reveal } from "@/components/shared/Reveal";
import { CTA } from "@/components/home/CTA";
import Link from "next/link";
import FAQ from "./FAQ";

export const metadata: Metadata = {
  title: "Pricing — ORBIT",
};

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* HEADER */}
      <section className="pt-[72px] pb-24">
        <div className="container mx-auto px-6 md:px-16 w-full max-w-[1400px]">
          <Reveal className="mt-24 md:mt-32">
            <span className="font-heading font-medium text-xs tracking-[0.15em] uppercase text-orbit block mb-6">
              Plans
            </span>
            <h1 className="font-heading font-bold text-[clamp(3rem,8vw,7rem)] leading-[0.92] tracking-[-0.04em] uppercase mb-8">
              PRICING.
            </h1>
            <p className="text-[1.0625rem] leading-[1.8] text-[#555] font-light max-w-2xl">
              Transparent pricing for comprehensive web and AI solutions. Choose the plan that fits your current stage, and upgrade as you grow.
            </p>
          </Reveal>
        </div>
      </section>

      {/* PRICING GRID */}
      <section className="py-24 bg-[#FAFAFA]">
        <div className="container mx-auto px-6 md:px-16 w-full max-w-[1400px]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* FOUNDATION */}
            <Reveal delay={0.1}>
              <div className="bg-white border border-[#E5E5E5] p-10 h-full flex flex-col">
                <div className="mb-8">
                  <h3 className="font-heading font-bold text-2xl tracking-wide uppercase mb-2">Foundation</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="font-heading font-bold text-4xl tracking-tighter">₹14,999</span>
                    <span className="text-[#555] text-sm uppercase tracking-widest font-heading">/mo</span>
                  </div>
                </div>
                
                <div className="flex-grow">
                  <ul className="space-y-4 mb-10">
                    {[
                      "Professional website (5 pages)",
                      "Basic AI chatbot",
                      "SEO optimization",
                      "Monthly content updates",
                      "Email support",
                      "SSL certificate",
                      "Basic analytics",
                      "Mobile responsive design"
                    ].map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-[1.0625rem] leading-[1.6] text-[#555] font-light">
                        <div className="w-1.5 h-1.5 bg-orbit shrink-0"></div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link href="/contact" className="w-full text-center px-10 py-4 border-[1.5px] border-foreground text-foreground font-heading font-semibold text-[0.8125rem] tracking-[0.1em] uppercase hover:bg-foreground hover:text-white transition-colors">
                  Get Started
                </Link>
              </div>
            </Reveal>

            {/* GROWTH */}
            <Reveal delay={0.2}>
              <div className="bg-black text-white p-10 h-full flex flex-col relative border border-black">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-orbit px-4 py-1">
                  <span className="font-heading font-bold text-[0.65rem] tracking-[0.2em] uppercase text-white">Recommended</span>
                </div>
                
                <div className="mb-8 mt-2">
                  <h3 className="font-heading font-bold text-2xl tracking-wide uppercase mb-2">Growth</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="font-heading font-bold text-4xl tracking-tighter">₹29,999</span>
                    <span className="text-[#A0A0A0] text-sm uppercase tracking-widest font-heading">/mo</span>
                  </div>
                </div>
                
                <div className="flex-grow">
                  <ul className="space-y-4 mb-10">
                    {[
                      "Premium custom website (unlimited pages)",
                      "Advanced AI chatbot with product training",
                      "WhatsApp AI agent",
                      "Smart admin dashboard",
                      "Business analytics dashboard",
                      "Email automation (5,000/month)",
                      "WhatsApp automation",
                      "Advanced SEO with monthly reports",
                      "Priority support (24hr response)",
                      "Weekly updates",
                      "Bug fixes within 24 hours",
                      "Security monitoring",
                      "Daily backups",
                      "Performance optimization"
                    ].map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-[1.0625rem] leading-[1.6] text-[#CCC] font-light">
                        <div className="w-1.5 h-1.5 bg-orbit shrink-0"></div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link href="/contact" className="w-full text-center px-10 py-4 bg-orbit text-white font-heading font-semibold text-[0.8125rem] tracking-[0.1em] uppercase hover:bg-orbit-dark transition-colors">
                  Get Started
                </Link>
              </div>
            </Reveal>

            {/* SCALE */}
            <Reveal delay={0.3}>
              <div className="bg-white border border-[#E5E5E5] p-10 h-full flex flex-col">
                <div className="mb-8">
                  <h3 className="font-heading font-bold text-2xl tracking-wide uppercase mb-2">Scale</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="font-heading font-bold text-4xl tracking-tighter">Custom</span>
                  </div>
                </div>
                
                <div className="flex-grow">
                  <ul className="space-y-4 mb-10">
                    {[
                      "Everything in Growth",
                      "Multi-location support",
                      "Custom integrations (ERP, POS)",
                      "Dedicated account manager",
                      "SLA guarantee (99.9% uptime)",
                      "24/7 phone & video support",
                      "Custom AI model training",
                      "White-label solutions",
                      "Quarterly business reviews",
                      "On-site training sessions"
                    ].map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-[1.0625rem] leading-[1.6] text-[#555] font-light">
                        <div className="w-1.5 h-1.5 bg-orbit shrink-0"></div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link href="/contact" className="w-full text-center px-10 py-4 border-[1.5px] border-foreground text-foreground font-heading font-semibold text-[0.8125rem] tracking-[0.1em] uppercase hover:bg-foreground hover:text-white transition-colors">
                  Contact Sales
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="py-24">
        <div className="container mx-auto px-6 md:px-16 w-full max-w-[1400px]">
          <Reveal>
            <h2 className="font-heading font-bold text-4xl tracking-tight uppercase mb-16">Compare Features</h2>
            <div className="overflow-x-auto pb-8">
              <table className="w-full min-w-[800px] text-left border-collapse">
                <thead>
                  <tr className="border-b-[2px] border-foreground">
                    <th className="py-6 pr-6 font-heading font-bold text-lg tracking-wide uppercase w-1/4">Feature</th>
                    <th className="py-6 px-6 font-heading font-bold text-lg tracking-wide uppercase w-1/4">Foundation</th>
                    <th className="py-6 px-6 font-heading font-bold text-lg tracking-wide uppercase text-orbit w-1/4">Growth</th>
                    <th className="py-6 px-6 font-heading font-bold text-lg tracking-wide uppercase w-1/4">Scale</th>
                  </tr>
                </thead>
                <tbody className="text-[1.0625rem] text-[#555] font-light">
                  {/* Category: Website & SEO */}
                  <tr>
                    <td colSpan={4} className="py-6 font-heading font-semibold text-sm tracking-[0.15em] uppercase text-black pt-12 border-b border-[#E5E5E5]">Website & SEO</td>
                  </tr>
                  {[
                    ["Pages", "5 Pages", "Unlimited", "Unlimited"],
                    ["Design", "Template Based", "Premium Custom", "Premium Custom"],
                    ["Mobile Responsive", "✓", "✓", "✓"],
                    ["SEO Optimization", "Basic", "Advanced + Reports", "Advanced + Reports"],
                    ["Content Updates", "Monthly", "Weekly", "On-demand"]
                  ].map((row, i) => (
                    <tr key={i} className="border-b border-[#E5E5E5] hover:bg-[#FAFAFA] transition-colors">
                      <td className="py-5 pr-6 font-medium text-black">{row[0]}</td>
                      <td className="py-5 px-6">{row[1]}</td>
                      <td className="py-5 px-6 font-medium text-black">{row[2]}</td>
                      <td className="py-5 px-6">{row[3]}</td>
                    </tr>
                  ))}

                  {/* Category: AI & Automation */}
                  <tr>
                    <td colSpan={4} className="py-6 font-heading font-semibold text-sm tracking-[0.15em] uppercase text-black pt-12 border-b border-[#E5E5E5]">AI & Automation</td>
                  </tr>
                  {[
                    ["AI Chatbot", "Basic", "Advanced (Product Trained)", "Custom AI Model"],
                    ["WhatsApp Agent", "—", "✓", "✓"],
                    ["Email Automation", "—", "5,000 / month", "Unlimited"],
                    ["WhatsApp Automation", "—", "✓", "✓"],
                    ["Custom Integrations", "—", "—", "ERP, POS, etc."]
                  ].map((row, i) => (
                    <tr key={i} className="border-b border-[#E5E5E5] hover:bg-[#FAFAFA] transition-colors">
                      <td className="py-5 pr-6 font-medium text-black">{row[0]}</td>
                      <td className="py-5 px-6">{row[1]}</td>
                      <td className="py-5 px-6 font-medium text-black">{row[2]}</td>
                      <td className="py-5 px-6">{row[3]}</td>
                    </tr>
                  ))}

                  {/* Category: Support & Infrastructure */}
                  <tr>
                    <td colSpan={4} className="py-6 font-heading font-semibold text-sm tracking-[0.15em] uppercase text-black pt-12 border-b border-[#E5E5E5]">Support & Infrastructure</td>
                  </tr>
                  {[
                    ["Support", "Email", "Priority (24hr)", "24/7 Phone & Video"],
                    ["Dedicated Account Manager", "—", "—", "✓"],
                    ["Analytics", "Basic", "Business Dashboard", "Business Dashboard"],
                    ["Backups", "Weekly", "Daily", "Real-time"],
                    ["SLA Guarantee", "—", "—", "99.9% Uptime"]
                  ].map((row, i) => (
                    <tr key={i} className="border-b border-[#E5E5E5] hover:bg-[#FAFAFA] transition-colors">
                      <td className="py-5 pr-6 font-medium text-black">{row[0]}</td>
                      <td className="py-5 px-6">{row[1]}</td>
                      <td className="py-5 px-6 font-medium text-black">{row[2]}</td>
                      <td className="py-5 px-6">{row[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-[#FAFAFA]">
        <div className="container mx-auto px-6 md:px-16 w-full max-w-[1400px]">
          <Reveal>
            <div className="flex flex-col md:flex-row gap-16">
              <div className="md:w-1/3">
                <h2 className="font-heading font-bold text-4xl tracking-tight uppercase mb-6">FAQ</h2>
                <p className="text-[1.0625rem] leading-[1.8] text-[#555] font-light">
                  Got questions? We've got answers. If you need more information, feel free to contact our team.
                </p>
              </div>
              <div className="md:w-2/3">
                <FAQ />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTA />
    </main>
  );
}
