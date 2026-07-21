import { Metadata } from 'next';
import { Reveal } from "@/components/shared/Reveal";
import { CTA } from "@/components/home/CTA";

export const metadata: Metadata = {
  title: 'Services — ORBIT',
  description: 'Explore the comprehensive suite of 13 premium services offered by ORBIT, from handcrafted websites to AI customer support.',
};

const services = [
  {
    num: "01",
    title: "PREMIUM WEBSITE",
    desc: "A bespoke, handcrafted online presence tailored to your brand's unique identity. Built with modern technologies to ensure lightning-fast performance, flawless responsiveness, and an unparalleled user experience.",
    features: [
      "Product catalog",
      "Mobile-first design",
      "UPI integration",
      "Custom CMS"
    ]
  },
  {
    num: "02",
    title: "AI CUSTOMER SUPPORT",
    desc: "Intelligent conversational agents designed to provide instant, accurate assistance round the clock. Enhance customer satisfaction and streamline support operations with advanced natural language processing.",
    features: [
      "AI chatbot trained on the business",
      "24/7 replies",
      "Lead qualification",
      "Product recommendations",
      "Multi-language support"
    ]
  },
  {
    num: "03",
    title: "AI WHATSAPP AGENT",
    desc: "Leverage the world's most popular messaging app to drive sales and engage customers directly. Our AI WhatsApp Agent acts as a dedicated sales representative in their pocket.",
    features: [
      "Automated order processing",
      "Product catalog sharing",
      "Follow-up sequences",
      "Regional language support"
    ]
  },
  {
    num: "04",
    title: "SMART ADMIN DASHBOARD",
    desc: "A centralized command center providing complete control over your business operations. Intuitive interfaces and powerful tools designed for maximum efficiency.",
    features: [
      "Inventory management",
      "Order tracking",
      "Customer CRM",
      "Financial overview"
    ]
  },
  {
    num: "05",
    title: "BUSINESS ANALYTICS",
    desc: "Transform raw data into actionable insights. Comprehensive analytics tools that empower data-driven decision-making and uncover new growth opportunities.",
    features: [
      "Real-time sales data",
      "Customer behavior insights",
      "Performance metrics",
      "Growth tracking"
    ]
  },
  {
    num: "06",
    title: "EMAIL AUTOMATION",
    desc: "Sophisticated email marketing systems that nurture leads and maximize customer lifetime value through perfectly timed, personalized communication.",
    features: [
      "Welcome sequences",
      "Promotional campaigns",
      "Order confirmations",
      "Re-engagement"
    ]
  },
  {
    num: "07",
    title: "WHATSAPP AUTOMATION",
    desc: "Proactive customer communication via WhatsApp. Keep your audience informed, engaged, and ready to purchase with automated messaging workflows.",
    features: [
      "Broadcast lists",
      "Automated replies",
      "Appointment scheduling",
      "Payment reminders"
    ]
  },
  {
    num: "08",
    title: "SEO OPTIMIZATION",
    desc: "Strategic search engine optimization to ensure your business ranks prominently when potential customers are looking for your products or services.",
    features: [
      "Local SEO",
      "Google Business Profile",
      "Keyword optimization",
      "Content strategy"
    ]
  },
  {
    num: "09",
    title: "REGULAR UPDATES",
    desc: "Continuous improvement of your digital assets. We proactively update features and technologies to keep your platform at the cutting edge.",
    features: [
      "Monthly feature updates",
      "Content refreshes",
      "Technology upgrades"
    ]
  },
  {
    num: "10",
    title: "BUG FIXES",
    desc: "Relentless quality assurance to guarantee flawless operation. Our rapid response team identifies and resolves issues before they impact your users.",
    features: [
      "Rapid response",
      "Thorough testing",
      "Zero-downtime patches"
    ]
  },
  {
    num: "11",
    title: "SECURITY MONITORING",
    desc: "Enterprise-grade protection for your business data and customer information. Rigorous security protocols and continuous monitoring against emerging threats.",
    features: [
      "24/7 threat detection",
      "SSL management",
      "Data encryption",
      "Compliance"
    ]
  },
  {
    num: "12",
    title: "BACKUP & RECOVERY",
    desc: "Bulletproof data preservation strategies. Rest easy knowing your critical business information is securely backed up and instantly recoverable in any scenario.",
    features: [
      "Daily automated backups",
      "Disaster recovery",
      "Data redundancy"
    ]
  },
  {
    num: "13",
    title: "PERFORMANCE MONITORING",
    desc: "Meticulous tracking of your platform's speed and reliability. We fine-tune technical infrastructure to ensure consistently optimal performance.",
    features: [
      "Uptime tracking",
      "Speed optimization",
      "Resource management",
      "CDN"
    ]
  }
];

export default function ServicesPage() {
  return (
    <main className="bg-white min-h-screen">
      {/* Header Section */}
      <section className="pt-[72px] pb-24 md:pb-32 mt-12 md:mt-24">
        <div className="container mx-auto px-6 md:px-16 w-full max-w-[1400px]">
          <Reveal>
            <div className="font-heading font-medium text-xs tracking-[0.15em] uppercase text-orbit mb-6">
              What We Do
            </div>
            <h1 className="font-heading font-bold text-[clamp(3rem,8vw,7rem)] leading-[0.92] tracking-[-0.04em] uppercase mb-8">
              OUR SERVICES
            </h1>
            <p className="text-[1.0625rem] leading-[1.8] text-[#555] font-light max-w-2xl">
              We provide a comprehensive ecosystem of digital services designed to elevate your business. From precision-engineered websites to intelligent software solutions.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Thick Divider */}
      <div className="h-[2px] bg-foreground w-full" />

      {/* Services List */}
      <section>
        {services.map((service, index) => (
          <div key={service.num}>
            <div className="container mx-auto px-6 md:px-16 w-full max-w-[1400px] py-16 md:py-24">
              <Reveal>
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
                  {/* Left / Number & Title */}
                  <div className="lg:w-1/3">
                    <div className="text-[#e5e5e5] font-heading font-bold text-[clamp(3rem,6vw,5rem)] leading-none mb-4">
                      {service.num}
                    </div>
                    <h2 className="font-heading font-bold text-3xl md:text-4xl uppercase tracking-[-0.02em]">
                      {service.title}
                    </h2>
                  </div>
                  
                  {/* Right / Description & Features */}
                  <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="text-[1.0625rem] leading-[1.8] text-[#555] font-light">
                      {service.desc}
                    </div>
                    <div>
                      <ul className="space-y-4">
                        {service.features.map((feature, i) => (
                          <li key={i} className="flex items-center gap-3">
                            <span className="w-1.5 h-1.5 bg-orbit shrink-0" />
                            <span className="text-[1.0625rem] leading-[1.8] text-[#555] font-light">
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
            {/* Thin Divider for all but the last item */}
            {index !== services.length - 1 && (
              <div className="w-full h-px bg-border" />
            )}
          </div>
        ))}
      </section>

      {/* CTA Section */}
      <CTA />
    </main>
  );
}
