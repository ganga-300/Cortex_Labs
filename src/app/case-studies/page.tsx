import { Metadata } from 'next';
import { Reveal } from '@/components/shared/Reveal';
import { CTA } from '@/components/home/CTA';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Case Studies — ORBIT',
  description: 'Explore our portfolio of high-end digital solutions for PC retail and enterprise IT sectors.',
};

const caseStudies = [
  {
    name: 'TechZone Computers',
    city: 'Jaipur',
    industry: 'PC Components Retail',
    services: 'Website, AI Chatbot, SEO, Analytics',
    tech: 'Next.js, TensorFlow, Python, MongoDB',
    description: 'Developed a comprehensive online presence with an intelligent AI chatbot to handle customer queries, leading to a 300% increase in online inquiries.',
  },
  {
    name: 'GameForge PC',
    city: 'Hyderabad',
    industry: 'Custom Gaming PC Builder',
    services: 'Website, WhatsApp AI, Email Automation',
    tech: 'React, Node.js, OpenAI, Redis',
    description: 'Implemented an automated consultation system using WhatsApp AI and email workflows. The WhatsApp agent now handles 80% of all consultations.',
  },
  {
    name: 'CompuMart India',
    city: 'Pune',
    industry: 'Multi-Location Retail Chain',
    services: 'Full Ecosystem',
    tech: 'Next.js, Python, PostgreSQL, AWS',
    description: 'Built a unified platform to seamlessly connect and manage operations across 3 physical store locations with synchronized inventory and centralized management.',
  },
  {
    name: 'BuildMyPC',
    city: 'Lucknow',
    industry: 'Online Custom PC Builder',
    services: 'Website, PC Builder Tool, AI Recommendations',
    tech: 'React, Python, TensorFlow Lite, Stripe',
    description: 'Created an interactive custom PC builder tool featuring AI-powered compatibility checks and tailored component recommendations.',
  },
  {
    name: 'Silicon Valley Computers',
    city: 'Bengaluru',
    industry: 'Enterprise IT Solutions',
    services: 'Website, Dashboard, Email, Security',
    tech: 'Vue.js, Django, PostgreSQL, Docker',
    description: 'Designed and deployed a complete B2B procurement platform with secure dashboards and enterprise-grade email integrations.',
  }
];

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Page Header */}
      <section className="pt-[140px] pb-24 md:pt-[180px] md:pb-32">
        <div className="container mx-auto px-6 md:px-16 w-full max-w-[1400px]">
          <Reveal>
            <div className="flex flex-col gap-6">
              <span className="font-heading font-medium text-xs tracking-[0.15em] uppercase text-orbit">
                Our Work
              </span>
              <h1 className="font-heading font-bold text-[clamp(3rem,8vw,7rem)] leading-[0.92] tracking-[-0.04em] uppercase text-foreground">
                Case Studies
              </h1>
              <p className="text-[1.0625rem] leading-[1.8] text-[#555] font-light max-w-2xl mt-4">
                We design and build digital ecosystems for the PC retail sector, enabling growth through cutting-edge technology and intelligent automation.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Case Studies List */}
      <section className="pb-32">
        <div className="container mx-auto px-6 md:px-16 w-full max-w-[1400px] flex flex-col gap-32">
          {caseStudies.map((project, index) => (
            <div key={index} className="flex flex-col">
              {index > 0 && <div className="w-full h-px bg-border mb-32" />}
              
              {/* Project Image Placeholder */}
              <Reveal delay={0.1}>
                <div className="w-full aspect-[16/9] bg-[#1a1a1a] relative overflow-hidden flex items-center justify-center mb-16">
                  {/* Grid overlay */}
                  <div className="absolute inset-0 bg-grid-pattern opacity-50" />
                  <h3 className="relative z-10 font-heading font-bold text-4xl md:text-6xl text-white tracking-tight uppercase">
                    {project.name}
                  </h3>
                </div>
              </Reveal>

              {/* Project Details Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
                {/* Info Column */}
                <div className="lg:col-span-7 flex flex-col gap-8">
                  <Reveal delay={0.2}>
                    <div className="flex flex-col gap-4">
                      <span className="font-heading font-medium text-xs tracking-[0.15em] uppercase text-orbit">
                        {project.city}
                      </span>
                      <h2 className="font-heading font-bold text-4xl md:text-5xl uppercase text-foreground leading-none tracking-[-0.02em]">
                        {project.name}
                      </h2>
                    </div>
                  </Reveal>

                  <Reveal delay={0.3}>
                    <p className="text-[1.0625rem] leading-[1.8] text-[#555] font-light">
                      {project.description}
                    </p>
                  </Reveal>

                  <Reveal delay={0.4}>
                    <div className="flex flex-wrap items-center gap-4 mt-4">
                      <Link 
                        href="#" 
                        className="px-10 py-4 bg-orbit text-white font-heading font-semibold text-[0.8125rem] tracking-[0.1em] uppercase hover:bg-orbit-dark transition-colors"
                      >
                        View Live Website
                      </Link>
                      <Link 
                        href="#" 
                        className="px-10 py-4 border-[1.5px] border-foreground text-foreground font-heading font-semibold text-[0.8125rem] tracking-[0.1em] uppercase hover:bg-foreground hover:text-white transition-colors"
                      >
                        Read Case Study
                      </Link>
                    </div>
                  </Reveal>
                </div>

                {/* Specs Column */}
                <div className="lg:col-span-5 flex flex-col justify-start">
                  <Reveal delay={0.3} className="w-full">
                    <div className="flex flex-col w-full border-t border-border">
                      <div className="py-6 border-b border-border flex flex-col gap-2">
                        <span className="font-heading font-medium text-xs tracking-[0.15em] uppercase text-orbit">
                          Industry
                        </span>
                        <span className="text-[1.0625rem] text-foreground font-medium">
                          {project.industry}
                        </span>
                      </div>
                      
                      <div className="py-6 border-b border-border flex flex-col gap-2">
                        <span className="font-heading font-medium text-xs tracking-[0.15em] uppercase text-orbit">
                          Services
                        </span>
                        <span className="text-[1.0625rem] text-[#555] font-light leading-relaxed">
                          {project.services}
                        </span>
                      </div>
                      
                      <div className="py-6 border-b border-border flex flex-col gap-2">
                        <span className="font-heading font-medium text-xs tracking-[0.15em] uppercase text-orbit">
                          Technology
                        </span>
                        <span className="text-[1.0625rem] text-[#555] font-light leading-relaxed">
                          {project.tech}
                        </span>
                      </div>
                    </div>
                  </Reveal>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Reveal delay={0.2}>
        <CTA />
      </Reveal>
    </main>
  );
}
