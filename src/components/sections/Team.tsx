import Image from "next/image";
import { TEAM_MEMBERS } from "@/constants";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Container from "@/components/ui/Container";

export default function Team() {
  return (
    <section className="bg-white py-16 md:py-24" aria-label="Your Software Team">
      <Container>
        {/* Header */}
        <AnimatedSection>
          <span className="font-condensed font-bold text-xs tracking-[0.3em] text-[#f05a00] uppercase">
            THE BUILDERS
          </span>
          <h2 className="font-condensed font-black text-4xl md:text-5xl text-zinc-900 uppercase tracking-tight mt-2 leading-none">
            YOUR SOFTWARE TEAM
          </h2>
        </AnimatedSection>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 mt-12">
          {TEAM_MEMBERS.map((member, i) => (
            <AnimatedSection key={member.name} delay={i * 150}>
              {/* Top divider */}
              <div className="border-t border-zinc-200 pt-8">
                <div className="flex gap-5">
                  {/* Photo */}
                  <div className="relative w-[140px] h-[140px] shrink-0 overflow-hidden">
                    <Image
                      src={member.imageSrc}
                      alt={`${member.name} — ${member.role}`}
                      fill
                      sizes="140px"
                      className="object-cover grayscale"
                      loading="lazy"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex flex-col justify-start">
                    <h3 className="font-condensed font-black text-xl md:text-2xl text-zinc-900 uppercase tracking-tight leading-none">
                      {member.name}
                    </h3>
                    <span className="font-condensed font-bold text-[10px] tracking-[0.2em] text-[#f05a00] uppercase mt-1">
                      {member.role}
                    </span>
                    <p className="text-sm text-zinc-500 leading-relaxed mt-3">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>
  );
}
