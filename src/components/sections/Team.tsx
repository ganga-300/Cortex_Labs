import Image from "next/image";
import { TEAM_MEMBERS } from "@/constants";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Section from "@/components/ui/Section";
import { ExternalLink } from "lucide-react";

export default function Team() {
  return (
    <Section id="team" label="Hardware Intelligence">
      {/* Header - Centered */}
      <div className="flex flex-col items-center text-center mb-32">
        <AnimatedSection>
          <span className="eyebrow mb-6 block">CORE ARCHITECTS</span>
          <h2 className="heading-heavy text-[56px] md:text-[80px] text-zinc-900 leading-[1]">
            HARDWARE INTELLIGENCE
          </h2>
        </AnimatedSection>
      </div>

      {/* Team Grid - Centered with consistent width */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 lg:gap-32 border-t border-zinc-100 pt-32 max-w-5xl mx-auto w-full px-6 md:px-12">
        {TEAM_MEMBERS.map((member, i) => (
          <AnimatedSection key={member.name} delay={i * 200}>
            <div className="flex flex-col sm:flex-row gap-12 items-start group">
              {/* Profile Photo - Evolved square */}
              <div className="relative w-full sm:w-[220px] aspect-square shrink-0 overflow-hidden border border-zinc-100 shadow-2xl">
                <Image
                  src={member.imageSrc}
                  alt={`${member.name} — ${member.role}`}
                  fill
                  sizes="220px"
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100"
                  loading="lazy"
                />
              </div>

              {/* Info */}
              <div className="flex flex-col pt-4">
                <h3 className="heading-heavy text-3xl md:text-4xl text-zinc-900 leading-none">
                  {member.name}
                </h3>
                <span className="font-condensed font-bold text-[11px] tracking-[0.4em] text-[#FF5500] uppercase mt-5 italic">
                  {member.name === "VIKRAM SINGH" ? "SYSTEMS ARCHITECT // EX-INTEL" : "AI OPTIMIZATION LEAD // EX-NVIDIA"}
                </span>
                
                <p className="text-base text-zinc-500 font-medium leading-relaxed mt-10 mb-12 max-w-[300px]">
                  {member.bio}
                </p>

                {/* Social Button */}
                <button 
                  className="w-14 h-14 border border-zinc-200 flex items-center justify-center hover:bg-[#111111] hover:border-[#111111] hover:text-white transition-all shadow-lg hover:shadow-xl"
                  aria-label={`Visit ${member.name}'s profile`}
                >
                  <ExternalLink size={20} className="text-zinc-300 group-hover:text-white transition-colors" />
                </button>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </Section>
  );
}
