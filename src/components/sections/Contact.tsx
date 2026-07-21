"use client";

import { useState, FormEvent } from "react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";

export default function Contact() {
  const [formState, setFormState] = useState({
    fullName: "",
    shopName: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formState);
  };

  return (
    <Section id="contact" label="Final Protocol" className="!p-0 overflow-hidden" fullWidth>
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] min-h-[800px] border-t border-zinc-100">
        
        {/* Left - Protocol Text */}
        <div className="bg-white py-32 md:py-48 flex flex-col justify-between h-full">
          <Container className="relative z-10">
            <AnimatedSection className="max-w-2xl">
              <span className="eyebrow mb-8 block italic font-bold tracking-[0.6em]">PHASE_04 // FINAL_SYNC</span>
              <h2 className="heading-heavy text-[56px] sm:text-[80px] md:text-[100px] lg:text-[120px] text-zinc-900 leading-[0.9]">
                READY FOR THE<br />
                <span className="outline-text">FUTURE OF</span><br />
                HARDWARE?
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-32 border-t border-zinc-100 pt-20">
                <div className="group">
                  <h4 className="font-condensed font-bold text-[16px] tracking-[0.3em] text-zinc-900 uppercase italic group-hover:text-[#FF5500] transition-colors">PROTOCOL 404</h4>
                  <p className="font-condensed font-medium text-[12px] tracking-[0.1em] text-zinc-400 uppercase mt-5 leading-relaxed max-w-[260px]">
                    Decommission legacy systems. Initialize AI-driven automated syncing core.
                  </p>
                </div>
                <div className="group">
                  <h4 className="font-condensed font-bold text-[16px] tracking-[0.3em] text-zinc-900 uppercase italic group-hover:text-[#FF5500] transition-colors">PROTOCOL 808</h4>
                  <p className="font-condensed font-medium text-[12px] tracking-[0.1em] text-zinc-400 uppercase mt-5 leading-relaxed max-w-[260px]">
                    Scale to national infrastructure via Orbit automated logistics network.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </Container>
        </div>

        {/* Right - Dark System Interface */}
        <div className="bg-[#111111] py-32 md:py-48 px-12 md:px-24 flex flex-col justify-center h-full group">
          <AnimatedSection delay={200} className="max-w-md mx-auto w-full">
            <form onSubmit={handleSubmit} className="flex flex-col gap-12">
              <div className="text-center">
                <h3 className="font-condensed font-bold text-2xl text-white tracking-[0.3em] uppercase mb-2">INITIALIZE_REQUEST</h3>
                <div className="h-0.5 w-12 bg-[#FF5500] mx-auto opacity-50"></div>
              </div>
              
              <div className="flex flex-col gap-4">
                <label className="font-condensed font-bold text-[11px] tracking-[0.4em] text-zinc-600 uppercase italic">OPERATOR_NAME</label>
                <input 
                  type="text" 
                  placeholder="NAME_REQUIRED"
                  value={formState.fullName}
                  onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                  className="bg-transparent border-b border-zinc-800 py-6 text-sm text-white placeholder:text-zinc-900 outline-none focus:border-[#FF5500] transition-all"
                  required
                />
              </div>

              <div className="flex flex-col gap-4">
                <label className="font-condensed font-bold text-[11px] tracking-[0.4em] text-zinc-600 uppercase italic">SYSTEM_IDENTIFIER</label>
                <input 
                  type="text" 
                  placeholder="BUSINESS_ID"
                  value={formState.shopName}
                  onChange={(e) => setFormState({ ...formState, shopName: e.target.value })}
                  className="bg-transparent border-b border-zinc-800 py-6 text-sm text-white placeholder:text-zinc-900 outline-none focus:border-[#FF5500] transition-all"
                />
              </div>

              <div className="flex flex-col gap-4">
                <label className="font-condensed font-bold text-[11px] tracking-[0.4em] text-zinc-600 uppercase italic">SPEC_PAYLOAD</label>
                <textarea 
                  placeholder="ENTER_DETAILS"
                  rows={3}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="bg-transparent border-b border-zinc-800 py-6 text-sm text-white placeholder:text-zinc-900 outline-none focus:border-[#FF5500] transition-all resize-none"
                />
              </div>

              <div className="flex flex-col gap-6 mt-12">
                <button
                  type="submit"
                  className="w-full bg-[#FF5500] text-white font-condensed font-bold text-[15px] tracking-[0.3em] py-7 hover:bg-white hover:text-[#111111] transition-all uppercase italic shadow-2xl"
                >
                  DEPLOY_ORBIT_SYS
                </button>
                
                <button
                  type="button"
                  className="w-full border border-zinc-800 text-zinc-500 font-condensed font-bold text-[11px] tracking-[0.3em] py-5 hover:bg-zinc-900 hover:text-white transition-all uppercase"
                >
                  REQUEST_SPEC_PDF
                </button>
              </div>
            </form>
            
            <div className="mt-24 text-center">
              <span className="font-condensed font-bold text-[11px] tracking-[0.8em] text-zinc-800 uppercase animate-pulse">
                v.4.8.2_STABLE
              </span>
            </div>
          </AnimatedSection>
        </div>

      </div>
    </Section>
  );
}
