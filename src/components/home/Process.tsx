import { Reveal } from "@/components/shared/Reveal";

const steps = [
  {
    number: "01",
    title: "Discover",
    desc: "We visit your store (virtually or in-person), understand your products, customers, and challenges. We study your competition and identify opportunities.",
  },
  {
    number: "02",
    title: "Design",
    desc: "Our designers create a custom visual identity and user experience tailored to your brand. Every pixel is intentional, every interaction is crafted.",
  },
  {
    number: "03",
    title: "Develop",
    desc: "Our engineers build your website and AI systems using modern technology. Fast, secure, and scalable. We integrate everything into one seamless platform.",
  },
  {
    number: "04",
    title: "Launch & Grow",
    desc: "We launch your digital presence, train your team, and provide ongoing support. Monthly updates, security patches, and performance optimization included.",
  },
];

export const Process = () => {
  return (
    <section className="py-[clamp(4rem,10vw,10rem)] bg-white">
      <div className="container mx-auto px-6 md:px-16 w-full max-w-[1400px]">
        <Reveal>
          <span className="block font-heading font-medium text-xs tracking-[0.15em] uppercase text-orbit mb-6">
            How We Work
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-heading font-bold text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] tracking-[-0.03em] uppercase mb-[clamp(3rem,6vw,6rem)]">
            Our Process<span className="text-orbit">.</span>
          </h2>
        </Reveal>
      </div>

      <div className="container mx-auto px-6 md:px-16 w-full max-w-[1600px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t-[2px] border-foreground">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`relative p-[clamp(2rem,3vw,3rem)] md:px-[clamp(1.5rem,2vw,2rem)] group
                ${index !== 3 ? "lg:border-r border-border" : ""}
                ${index === 0 || index === 2 ? "md:border-r border-border" : ""}
                ${index < 2 ? "md:border-b lg:border-b-0 border-border" : ""}
                ${index < 3 ? "border-b md:border-b-0 border-border" : ""}
              `}
            >
              {/* Hover Accent Line */}
              <div className="absolute top-[-2px] left-0 w-full h-[2px] bg-orbit scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100 z-10"></div>
              
              <Reveal delay={0.1 * index}>
                <div className="font-heading font-bold text-[clamp(2.5rem,4vw,4rem)] leading-none text-[#f0f0f0] mb-6">
                  {step.number}
                </div>
                <h3 className="font-heading font-bold text-[clamp(1rem,1.5vw,1.25rem)] tracking-[-0.01em] uppercase text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-[0.875rem] leading-[1.7] text-[#777] font-light">
                  {step.desc}
                </p>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
