"use client";

import { useState, FormEvent } from "react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Container from "@/components/ui/Container";

export default function Contact() {
  const [formState, setFormState] = useState({
    fullName: "",
    shopName: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // V1: UI only — backend not connected
    console.log("Form submitted:", formState);
  };

  return (
    <section id="contact" className="bg-white py-16 md:py-24" aria-label="Contact Us">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          {/* Left — Info */}
          <AnimatedSection>
            <div>
              <span className="font-condensed font-bold text-xs tracking-[0.3em] text-[#f05a00] uppercase">
                GET IN TOUCH
              </span>
              <h2 className="font-condensed font-black text-4xl md:text-5xl text-zinc-900 uppercase tracking-tight mt-2 leading-none">
                CONTACT US
              </h2>
              <p className="text-sm text-zinc-500 leading-relaxed mt-5 max-w-xs">
                Have questions about how we can help your shop? Send us a
                message or visit our office.
              </p>

              <div className="mt-8 flex flex-col gap-3">
                <div className="flex items-start gap-3">
                  <span className="font-condensed font-bold text-sm text-[#f05a00] tracking-wide shrink-0">
                    Email:
                  </span>
                  <a
                    href="mailto:hello@titanium.ai"
                    className="text-sm text-zinc-700 hover:text-[#f05a00] transition-colors"
                  >
                    hello@titanium.ai
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <span className="font-condensed font-bold text-sm text-[#f05a00] tracking-wide shrink-0">
                    Phone:
                  </span>
                  <a
                    href="tel:+919876543210"
                    className="text-sm text-zinc-700 hover:text-[#f05a00] transition-colors"
                  >
                    +91 98765 43210
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <span className="font-condensed font-bold text-sm text-[#f05a00] tracking-wide shrink-0">
                    Office:
                  </span>
                  <span className="text-sm text-zinc-700">
                    Tech Park, Bengaluru, India
                  </span>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Right — Form */}
          <AnimatedSection delay={200}>
            <form
              onSubmit={handleSubmit}
              className="bg-zinc-100 p-6 md:p-8 flex flex-col gap-5"
              aria-label="Contact form"
            >
              {/* Full Name */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="fullName"
                  className="font-condensed font-bold text-[10px] tracking-[0.2em] text-zinc-500 uppercase"
                >
                  FULL NAME
                </label>
                <input
                  id="fullName"
                  type="text"
                  placeholder="Enter your name"
                  value={formState.fullName}
                  onChange={(e) =>
                    setFormState({ ...formState, fullName: e.target.value })
                  }
                  className="bg-transparent border-b border-zinc-300 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none focus:border-[#f05a00] transition-colors"
                  required
                  autoComplete="name"
                />
              </div>

              {/* Shop Name */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="shopName"
                  className="font-condensed font-bold text-[10px] tracking-[0.2em] text-zinc-500 uppercase"
                >
                  SHOP NAME
                </label>
                <input
                  id="shopName"
                  type="text"
                  placeholder="Enter your shop name"
                  value={formState.shopName}
                  onChange={(e) =>
                    setFormState({ ...formState, shopName: e.target.value })
                  }
                  className="bg-transparent border-b border-zinc-300 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none focus:border-[#f05a00] transition-colors"
                  autoComplete="organization"
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="message"
                  className="font-condensed font-bold text-[10px] tracking-[0.2em] text-zinc-500 uppercase"
                >
                  MESSAGE
                </label>
                <textarea
                  id="message"
                  placeholder="How can we help?"
                  rows={4}
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                  className="bg-transparent border-b border-zinc-300 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none focus:border-[#f05a00] transition-colors resize-y"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="mt-2 bg-[#f05a00] text-white font-condensed font-bold text-xs tracking-[0.2em] uppercase py-4 px-8 hover:bg-[#d94f00] transition-colors w-full"
                aria-label="Send message"
              >
                SEND MESSAGE
              </button>
            </form>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
