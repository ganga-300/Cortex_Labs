import Image from "next/image";
import { Reveal } from "@/components/shared/Reveal";

const teamMembers = [
  { name: "Arjun Mehta", role: "Founder & CEO", image: "/images/team-founder.jpg", initials: "" },
  { name: "Neha Kapoor", role: "Project Manager", image: "", initials: "NK" },
  { name: "Rohan Kumar", role: "AI Engineer", image: "", initials: "RK" },
  { name: "Priya Gupta", role: "Full Stack Developer", image: "", initials: "PG" },
  { name: "Ananya Iyer", role: "UI/UX Designer", image: "/images/team-designer.jpg", initials: "" },
  { name: "Vikram Sharma", role: "Frontend Developer", image: "", initials: "VS" },
  { name: "Aditya Patel", role: "Backend Developer", image: "", initials: "AP" },
  { name: "Sneha Reddy", role: "Automation Engineer", image: "", initials: "SR" },
  { name: "Karthik Nair", role: "DevOps & Cloud", image: "", initials: "KN" },
  { name: "Deepika Singh", role: "Sales & Client Success", image: "", initials: "DS" },
];

export const Team = () => {
  return (
    <section className="py-[clamp(4rem,10vw,10rem)] bg-white">
      <div className="container mx-auto px-6 md:px-16 w-full max-w-[1400px]">
        <div className="w-full h-[2px] bg-foreground mb-[clamp(3rem,6vw,6rem)]"></div>
        
        <Reveal>
          <span className="block font-heading font-medium text-xs tracking-[0.15em] uppercase text-orbit mb-6">
            The People
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-heading font-bold text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] tracking-[-0.03em] uppercase mb-[clamp(3rem,6vw,6rem)]">
            Meet Our Team<span className="text-orbit">.</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-[clamp(1rem,2vw,2rem)]">
          {teamMembers.map((member, index) => (
            <Reveal key={member.name} delay={(index % 5) * 0.1}>
              <div className="group relative overflow-hidden">
                <div className="relative aspect-[3/4] bg-[#1a1a1a] overflow-hidden">
                  {member.image ? (
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
                      className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 ease-out"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="font-heading font-bold text-2xl text-[#333] tracking-[0.05em] group-hover:text-orbit transition-colors duration-500">
                        {member.initials}
                      </span>
                    </div>
                  )}
                </div>
                <div className="pt-4">
                  <h3 className="font-heading font-bold text-[0.9375rem] tracking-[-0.01em] uppercase text-foreground">
                    {member.name}
                  </h3>
                  <div className="text-xs font-medium text-orbit tracking-[0.05em] uppercase mt-1">
                    {member.role}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
