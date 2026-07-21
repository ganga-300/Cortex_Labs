import Link from "next/link";
import { Reveal } from "@/components/shared/Reveal";

export const CTA = () => {
  return (
    <section className="bg-foreground text-white py-[clamp(5rem,10vw,10rem)] text-center px-6">
      <div className="container mx-auto max-w-[900px]">
        <Reveal>
          <h2 className="font-heading font-bold text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] tracking-[-0.03em] uppercase mb-6 md:mb-10">
            Ready to Transform<br />Your <span className="text-orbit">Business</span>?
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-[1.0625rem] text-[#888] font-light max-w-[500px] mx-auto leading-[1.7] mb-[clamp(2rem,4vw,3rem)]">
            Let's build something exceptional together. Your customers are searching for you online right now—make sure they find you.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-10 py-4 bg-orbit text-white font-heading font-semibold text-[0.8125rem] tracking-[0.1em] uppercase hover:bg-orbit-dark transition-colors duration-300 group w-full sm:w-auto justify-center"
            >
              Start a Project
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-3 px-10 py-4 bg-transparent border-[1.5px] border-[#555] text-white font-heading font-semibold text-[0.8125rem] tracking-[0.1em] uppercase hover:bg-white hover:text-foreground hover:border-white transition-all duration-300 group w-full sm:w-auto justify-center"
            >
              View Pricing
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
