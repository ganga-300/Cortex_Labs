import Link from "next/link";
import { Reveal } from "@/components/shared/Reveal";

const plans = [
  {
    label: "Starter",
    name: "Foundation",
    desc: "Perfect for new PC shops establishing their first online presence.",
    price: "₹14,999",
    period: "Per Month",
    features: [
      "Professional website",
      "Basic AI chatbot",
      "SEO optimization",
      "Monthly updates",
      "Email support",
    ],
    featured: false,
    cta: "Get Started",
  },
  {
    label: "Most Popular",
    name: "Growth",
    desc: "For established stores ready to scale with AI automation and analytics.",
    price: "₹29,999",
    period: "Per Month",
    features: [
      "Premium custom website",
      "Advanced AI chatbot",
      "WhatsApp AI agent",
      "Admin dashboard",
      "Analytics dashboard",
      "Email automation",
      "Priority support",
    ],
    featured: true,
    cta: "Start Growing",
  },
  {
    label: "Enterprise",
    name: "Scale",
    desc: "For multi-location retailers and chains that need the full ecosystem.",
    price: "Custom",
    period: "Tailored to You",
    features: [
      "Everything in Growth",
      "Multi-location support",
      "Custom integrations",
      "Dedicated account manager",
      "SLA guarantee",
      "24/7 phone support",
    ],
    featured: false,
    cta: "Contact Sales",
  },
];

export const PricingPreview = () => {
  return (
    <section className="py-[clamp(4rem,10vw,10rem)] bg-white">
      <div className="container mx-auto px-6 md:px-16 w-full max-w-[1400px]">
        <Reveal>
          <span className="block font-heading font-medium text-xs tracking-[0.15em] uppercase text-orbit mb-6">
            Investment
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-heading font-bold text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] tracking-[-0.03em] uppercase mb-4">
            Pricing<span className="text-orbit">.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="text-xl leading-[1.7] text-muted-foreground font-light max-w-[560px] mb-[clamp(3rem,6vw,6rem)]">
            Transparent pricing. No hidden fees. Everything you need to transform your PC business.
          </p>
        </Reveal>
      </div>

      <div className="container mx-auto px-6 md:px-16 w-full max-w-[1600px]">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-3 border border-border lg:border-0">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col p-[clamp(2.5rem,4vw,4rem)] border-b lg:border-b lg:border-r border-border last:border-r-0 last:border-b-0 lg:last:border-b transition-colors duration-400 ${
                  plan.featured
                    ? "bg-foreground text-white"
                    : "bg-white hover:bg-[#fafafa]"
                }`}
              >
                <div
                  className={`font-heading font-medium text-xs tracking-[0.15em] uppercase mb-4 ${
                    plan.featured ? "text-orbit" : "text-orbit"
                  }`}
                >
                  {plan.label}
                </div>
                <h3
                  className={`font-heading font-bold text-[clamp(1.5rem,2.5vw,2rem)] uppercase tracking-[-0.01em] mb-3`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`text-[0.9375rem] leading-[1.6] font-light mb-8 ${
                    plan.featured ? "text-[#888]" : "text-[#777]"
                  }`}
                >
                  {plan.desc}
                </p>
                <div
                  className={`w-full h-px mb-8 ${
                    plan.featured ? "bg-[#333]" : "bg-border"
                  }`}
                ></div>
                <div
                  className={`font-heading font-bold text-[clamp(2.5rem,4vw,3.5rem)] tracking-[-0.03em] mb-1 ${
                    plan.featured ? "text-orbit" : "text-foreground"
                  }`}
                >
                  {plan.price}
                </div>
                <div className="text-[0.8125rem] text-[#888] tracking-[0.05em] uppercase mb-8">
                  {plan.period}
                </div>
                <div className="flex-1 flex flex-col gap-0 mb-10">
                  {plan.features.map((feature) => (
                    <div
                      key={feature}
                      className={`flex items-center gap-3 text-[0.875rem] py-3 border-b ${
                        plan.featured
                          ? "text-[#aaa] border-[#333]"
                          : "text-[#555] border-[#f0f0f0]"
                      }`}
                    >
                      <span className="text-orbit font-semibold text-xs">—</span>
                      {feature}
                    </div>
                  ))}
                </div>
                <Link
                  href="/contact"
                  className={`inline-flex items-center justify-center gap-3 w-full px-10 py-4 font-heading font-semibold text-[0.8125rem] tracking-[0.1em] uppercase transition-all duration-300 group ${
                    plan.featured
                      ? "bg-orbit text-white hover:bg-orbit-dark"
                      : "bg-transparent border-[1.5px] border-foreground text-foreground hover:bg-foreground hover:text-white"
                  }`}
                >
                  {plan.cta}
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="container mx-auto px-6 md:px-16 w-full max-w-[1400px] mt-[clamp(3rem,6vw,6rem)] text-center">
        <Reveal>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 font-heading font-semibold text-[0.8125rem] tracking-[0.1em] uppercase text-foreground hover:text-orbit relative after:content-[''] after:absolute after:-bottom-0.5 after:left-0 after:w-0 after:h-[1.5px] after:bg-orbit hover:after:w-full after:transition-all after:duration-400 group"
          >
            View Full Comparison
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
};
