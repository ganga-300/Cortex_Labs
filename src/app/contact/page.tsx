import { Metadata } from "next";
import { Reveal } from "@/components/shared/Reveal";
import { CTA } from "@/components/home/CTA";
import ContactForm from "./ContactForm";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact — ORBIT",
  description: "Get in touch to build something extraordinary.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Page Header */}
      <section className="pt-[140px] pb-16">
        <div className="container mx-auto px-6 md:px-16 w-full max-w-[1400px]">
          <Reveal>
            <div className="font-heading font-medium text-xs tracking-[0.15em] uppercase text-orbit mb-6">
              Get In Touch
            </div>
            <h1 className="font-heading font-bold text-[clamp(3rem,8vw,7rem)] leading-[0.92] tracking-[-0.04em] uppercase mb-10 max-w-[1000px]">
              LET'S BUILD SOMETHING EXTRAORDINARY
            </h1>
            <p className="text-[1.0625rem] leading-[1.8] text-[#555] font-light max-w-xl">
              Whether you have a clear vision or just a spark of an idea, we're ready to collaborate. Reach out to discuss how we can help elevate your digital presence.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main Content */}
      <section className="pb-32">
        <div className="container mx-auto px-6 md:px-16 w-full max-w-[1400px]">
          <div className="w-full h-px bg-border mb-16"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-20 lg:gap-32">
            
            {/* Left: Contact Form */}
            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>

            {/* Right: Contact Info */}
            <Reveal delay={0.2}>
              <div className="flex flex-col">
                <div className="py-6 border-b border-border first:pt-0">
                  <div className="font-heading font-semibold text-[0.6875rem] tracking-[0.15em] uppercase text-[#888] mb-2">
                    Email
                  </div>
                  <Link href="mailto:hello@orbit.agency" className="text-xl font-heading font-bold tracking-tight hover:text-orbit transition-colors">
                    hello@orbit.agency
                  </Link>
                </div>

                <div className="py-6 border-b border-border">
                  <div className="font-heading font-semibold text-[0.6875rem] tracking-[0.15em] uppercase text-[#888] mb-2">
                    WhatsApp
                  </div>
                  <Link href="https://wa.me/919876543210" className="text-xl font-heading font-bold tracking-tight hover:text-orbit transition-colors">
                    +91 98765 43210
                  </Link>
                </div>

                <div className="py-6 border-b border-border">
                  <div className="font-heading font-semibold text-[0.6875rem] tracking-[0.15em] uppercase text-[#888] mb-2">
                    Phone
                  </div>
                  <Link href="tel:+919876543210" className="text-xl font-heading font-bold tracking-tight hover:text-orbit transition-colors">
                    +91 98765 43210
                  </Link>
                </div>

                <div className="py-6 border-b border-border">
                  <div className="font-heading font-semibold text-[0.6875rem] tracking-[0.15em] uppercase text-[#888] mb-2">
                    Office
                  </div>
                  <address className="text-[1.0625rem] leading-[1.8] text-[#555] font-light not-italic">
                    42, Tech Park Road,
                    <br />
                    Koramangala, Bengaluru,
                    <br />
                    Karnataka 560034
                  </address>
                </div>

                <div className="py-6 border-b border-border">
                  <div className="font-heading font-semibold text-[0.6875rem] tracking-[0.15em] uppercase text-[#888] mb-2">
                    Working Hours
                  </div>
                  <p className="text-[1.0625rem] leading-[1.8] text-[#555] font-light">
                    Mon–Fri, 9:00 AM – 7:00 PM IST
                  </p>
                </div>
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* CTA */}
      <CTA />
    </main>
  );
}
