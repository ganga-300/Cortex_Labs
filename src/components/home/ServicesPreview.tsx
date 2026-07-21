import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/shared/Reveal";

export const ServicesPreview = () => {
  return (
    <section className="py-[clamp(4rem,10vw,10rem)] bg-white">
      <div className="container mx-auto px-6 md:px-16 w-full max-w-[1400px]">
        <div className="w-full h-[2px] bg-foreground mb-[clamp(3rem,6vw,6rem)]"></div>
        
        <Reveal>
          <span className="block font-heading font-medium text-xs tracking-[0.15em] uppercase text-orbit mb-6">
            What We Build
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-heading font-bold text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] tracking-[-0.03em] uppercase mb-[clamp(3rem,6vw,6rem)]">
            Services<span className="text-orbit">.</span>
          </h2>
        </Reveal>

        {/* Service 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-[clamp(3rem,6vw,6rem)] items-center py-[clamp(3rem,6vw,6rem)] border-b border-border">
          <div>
            <Reveal>
              <div className="font-heading font-bold text-xs text-orbit tracking-[0.1em] mb-4">
                01 / Service
              </div>
              <h3 className="font-heading font-bold text-[clamp(1.75rem,3.5vw,3rem)] leading-none tracking-[-0.02em] uppercase text-foreground mb-5">
                Premium Website
              </h3>
              <p className="text-base leading-[1.7] text-[#555] font-light mb-8 max-w-[520px]">
                A handcrafted, high-performance website that showcases your products, tells your story, and converts visitors into customers. Built for speed, built for sales.
              </p>
              <div className="flex flex-col gap-2.5 mb-8">
                {["Product catalog with live pricing", "Mobile-first responsive design", "UPI & payment gateway integration", "Custom CMS for easy updates"].map((benefit, i) => (
                  <div key={i} className="flex items-center gap-3 text-[0.9375rem] text-[#444] font-normal">
                    <span className="w-1.5 h-1.5 bg-orbit shrink-0"></span>
                    {benefit}
                  </div>
                ))}
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 font-heading font-semibold text-[0.8125rem] tracking-[0.1em] uppercase text-foreground hover:text-orbit relative after:content-[''] after:absolute after:-bottom-0.5 after:left-0 after:w-0 after:h-[1.5px] after:bg-orbit hover:after:w-full after:transition-all after:duration-400 group"
              >
                Learn More
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </Reveal>
          </div>
          <Reveal delay={0.2} direction="left" className="w-full h-full">
            <div className="relative w-full aspect-[4/3] bg-muted overflow-hidden group">
              <Image
                src="/images/retail-store.jpg"
                alt="Modern computer retail store"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover grayscale-[0.4] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
              />
            </div>
          </Reveal>
        </div>

        {/* Service 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-[clamp(3rem,6vw,6rem)] items-center py-[clamp(3rem,6vw,6rem)] border-b border-border">
          <Reveal delay={0.2} direction="right" className="w-full h-full order-2 lg:order-1">
            <div className="relative w-full aspect-[4/3] bg-muted overflow-hidden group">
              <Image
                src="/images/gpu-closeup.jpg"
                alt="High-end graphics card closeup"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover grayscale-[0.4] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
              />
            </div>
          </Reveal>
          <div className="order-1 lg:order-2">
            <Reveal>
              <div className="font-heading font-bold text-xs text-orbit tracking-[0.1em] mb-4">
                02 / Service
              </div>
              <h3 className="font-heading font-bold text-[clamp(1.75rem,3.5vw,3rem)] leading-none tracking-[-0.02em] uppercase text-foreground mb-5">
                AI Customer Support
              </h3>
              <p className="text-base leading-[1.7] text-[#555] font-light mb-8 max-w-[520px]">
                An intelligent chatbot trained on your specific products and inventory. It answers questions, recommends builds, and qualifies leads around the clock.
              </p>
              <div className="flex flex-col gap-2.5 mb-8">
                {["Trained on your product catalog", "24/7 automated customer support", "Lead qualification & capture", "Multi-language support"].map((benefit, i) => (
                  <div key={i} className="flex items-center gap-3 text-[0.9375rem] text-[#444] font-normal">
                    <span className="w-1.5 h-1.5 bg-orbit shrink-0"></span>
                    {benefit}
                  </div>
                ))}
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 font-heading font-semibold text-[0.8125rem] tracking-[0.1em] uppercase text-foreground hover:text-orbit relative after:content-[''] after:absolute after:-bottom-0.5 after:left-0 after:w-0 after:h-[1.5px] after:bg-orbit hover:after:w-full after:transition-all after:duration-400 group"
              >
                Learn More
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </Reveal>
          </div>
        </div>

        {/* Service 3 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-[clamp(3rem,6vw,6rem)] items-center py-[clamp(3rem,6vw,6rem)]">
          <div>
            <Reveal>
              <div className="font-heading font-bold text-xs text-orbit tracking-[0.1em] mb-4">
                03 / Service
              </div>
              <h3 className="font-heading font-bold text-[clamp(1.75rem,3.5vw,3rem)] leading-none tracking-[-0.02em] uppercase text-foreground mb-5">
                AI WhatsApp Agent
              </h3>
              <p className="text-base leading-[1.7] text-[#555] font-light mb-8 max-w-[520px]">
                Turn your WhatsApp into a sales machine. Our AI agent handles inquiries, shares product details, processes orders, and follows up with customers—automatically.
              </p>
              <div className="flex flex-col gap-2.5 mb-8">
                {["Automated order processing", "Product catalog sharing", "Customer follow-up sequences", "Hindi, English & regional languages"].map((benefit, i) => (
                  <div key={i} className="flex items-center gap-3 text-[0.9375rem] text-[#444] font-normal">
                    <span className="w-1.5 h-1.5 bg-orbit shrink-0"></span>
                    {benefit}
                  </div>
                ))}
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 font-heading font-semibold text-[0.8125rem] tracking-[0.1em] uppercase text-foreground hover:text-orbit relative after:content-[''] after:absolute after:-bottom-0.5 after:left-0 after:w-0 after:h-[1.5px] after:bg-orbit hover:after:w-full after:transition-all after:duration-400 group"
              >
                Learn More
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </Reveal>
          </div>
          <Reveal delay={0.2} direction="left" className="w-full h-full">
            <div className="relative w-full aspect-[4/3] bg-[#1a1a1a] flex items-center justify-center">
              <div className="text-center p-12">
                <div className="font-heading font-bold text-[clamp(2rem,4vw,3.5rem)] text-white tracking-[-0.03em] leading-[1.1]">
                  24<span className="text-orbit">/</span>7
                </div>
                <div className="text-xs text-[#666] uppercase tracking-[0.15em] mt-3">
                  Always On
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.3} className="mt-[clamp(3rem,6vw,6rem)] text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-3 px-10 py-4 bg-transparent border-[1.5px] border-foreground text-foreground font-heading font-semibold text-[0.8125rem] tracking-[0.1em] uppercase hover:bg-foreground hover:text-white transition-colors duration-300 group"
          >
            View All Services
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </Reveal>

      </div>
    </section>
  );
};
