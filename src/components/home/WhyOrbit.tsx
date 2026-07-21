import { Reveal } from "@/components/shared/Reveal";

const reasons = [
  {
    number: "01",
    title: "Industry Specialists",
    desc: "We don't build generic websites. Every solution is tailored specifically for PC hardware retailers, gaming stores, and custom build shops.",
  },
  {
    number: "02",
    title: "AI-First Approach",
    desc: "Our AI chatbots and WhatsApp agents understand PC components, pricing, and compatibility. They sell while you sleep.",
  },
  {
    number: "03",
    title: "Premium, Not Template",
    desc: "Every website we build is handcrafted. No templates, no cookie-cutter designs. Your store is unique and your website should be too.",
  },
  {
    number: "04",
    title: "Local Market Expertise",
    desc: "We understand Indian retail—UPI integration, WhatsApp commerce, regional language support, and local SEO that actually works.",
  },
  {
    number: "05",
    title: "Complete Ecosystem",
    desc: "Website, chatbot, dashboard, email, WhatsApp, SEO, analytics—everything works together as one integrated system.",
  },
  {
    number: "06",
    title: "Ongoing Partnership",
    desc: "We don't disappear after launch. Monthly updates, security monitoring, performance optimization, and dedicated support.",
  },
];

export const WhyOrbit = () => {
  return (
    <section className="py-[clamp(2rem,5vw,5rem)] bg-white">
      <div className="container mx-auto px-6 md:px-16 w-full max-w-[1400px]">
        <Reveal>
          <span className="block font-heading font-medium text-xs tracking-[0.15em] uppercase text-orbit mb-6">
            Why ORBIT
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-heading font-bold text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] tracking-[-0.03em] uppercase mb-[clamp(3rem,6vw,6rem)]">
            Built Different<span className="text-orbit">.</span>
          </h2>
        </Reveal>
      </div>
      
      <div className="container mx-auto px-6 md:px-16 w-full max-w-[1600px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-border">
          {reasons.map((reason, index) => (
            <div
              key={reason.number}
              className={`p-[clamp(2rem,3vw,3rem)] md:px-[clamp(1.5rem,2.5vw,2.5rem)] border-b border-border transition-colors duration-400 hover:bg-[#fafafa] group
                ${index % 3 !== 2 ? "lg:border-r" : ""}
                ${index % 2 === 0 ? "md:border-r lg:border-r" : "md:border-r-0 lg:border-r"}
              `}
            >
              <Reveal delay={0.1 * (index % 3)}>
                <div className="font-heading font-bold text-xs text-orbit tracking-[0.1em] mb-6">
                  {reason.number}
                </div>
                <h3 className="font-heading font-bold text-[clamp(1.125rem,1.75vw,1.5rem)] tracking-[-0.01em] uppercase text-foreground mb-4">
                  {reason.title}
                </h3>
                <p className="text-[0.9375rem] leading-[1.7] text-[#666] font-light">
                  {reason.desc}
                </p>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
