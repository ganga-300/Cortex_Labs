import { Reveal } from "@/components/shared/Reveal";

const testimonials = [
  {
    quote: "Before ORBIT, we were losing customers to online retailers. Now, our website generates more leads than our physical store. The AI chatbot handles 70% of customer queries automatically.",
    author: "Rajesh Verma",
    role: "Owner, TechZone Computers — Jaipur",
  },
  {
    quote: "The WhatsApp agent is a game changer. Customers send us a message at 2 AM, and by morning, the AI has already qualified the lead and scheduled a visit. Our sales went up 40%.",
    author: "Suresh Babu",
    role: "Founder, GameForge PC — Hyderabad",
  },
  {
    quote: "We run three stores across Pune. ORBIT built us a unified dashboard where we can manage inventory, orders, and customer data from all locations. It's like having a digital operations manager.",
    author: "Meera Joshi",
    role: "Director, CompuMart India — Pune",
  },
  {
    quote: "Our old website was a WordPress template that looked like every other shop online. ORBIT designed something that actually represents our brand. Customers tell us they chose us because of how professional our site looks.",
    author: "Amit Singh",
    role: "Owner, BuildMyPC — Lucknow",
  },
];

export const Testimonials = () => {
  return (
    <section className="py-[clamp(4rem,10vw,10rem)] bg-white">
      <div className="container mx-auto px-6 md:px-16 w-full max-w-[1400px]">
        <div className="w-full h-[2px] bg-foreground mb-[clamp(3rem,6vw,6rem)]"></div>

        <Reveal>
          <span className="block font-heading font-medium text-xs tracking-[0.15em] uppercase text-orbit mb-6">
            Client Stories
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-heading font-bold text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] tracking-[-0.03em] uppercase mb-[clamp(3rem,6vw,6rem)]">
            What They Say<span className="text-orbit">.</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-border">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className={`p-[clamp(2.5rem,4vw,4rem)] border-b border-border ${
                index % 2 === 0 ? "md:border-r border-border" : ""
              }`}
            >
              <Reveal delay={(index % 2) * 0.1}>
                <p className="font-heading font-medium text-[clamp(1.125rem,1.75vw,1.375rem)] leading-[1.5] text-foreground mb-8 tracking-[-0.01em]">
                  <span className="text-orbit text-[1.5em] leading-[0] mr-0.5">&ldquo;</span>
                  {t.quote}
                </p>
                <div className="font-heading font-bold text-[0.8125rem] uppercase tracking-[0.05em] text-foreground">
                  {t.author}
                </div>
                <div className="text-xs text-[#888] mt-1 tracking-wider">
                  {t.role}
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
