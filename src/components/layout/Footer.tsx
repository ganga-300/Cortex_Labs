import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="bg-foreground text-white py-12 md:py-20 border-t border-[#222]">
      <div className="container mx-auto px-6 md:px-16 w-full max-w-[1400px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-16">
          <div className="lg:col-span-2 max-w-[340px]">
            <div className="flex items-center gap-2 font-heading font-bold text-[1.375rem] tracking-wider uppercase mb-5">
              <span className="w-2 h-2 bg-orbit rounded-full inline-block"></span>
              ORBIT
            </div>
            <p className="text-sm leading-relaxed text-[#777] font-light">
              Premium digital solutions for PC hardware businesses across India. Websites, AI automation, and everything in between.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="font-heading font-semibold text-xs tracking-[0.15em] uppercase text-[#888] mb-3">
              Pages
            </h4>
            <Link href="/" className="text-sm text-[#aaa] hover:text-orbit transition-colors">Home</Link>
            <Link href="/services" className="text-sm text-[#aaa] hover:text-orbit transition-colors">Services</Link>
            <Link href="/case-studies" className="text-sm text-[#aaa] hover:text-orbit transition-colors">Case Studies</Link>
            <Link href="/pricing" className="text-sm text-[#aaa] hover:text-orbit transition-colors">Pricing</Link>
            <Link href="/contact" className="text-sm text-[#aaa] hover:text-orbit transition-colors">Contact</Link>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="font-heading font-semibold text-xs tracking-[0.15em] uppercase text-[#888] mb-3">
              Services
            </h4>
            <Link href="/services" className="text-sm text-[#aaa] hover:text-orbit transition-colors">Premium Websites</Link>
            <Link href="/services" className="text-sm text-[#aaa] hover:text-orbit transition-colors">AI Chatbots</Link>
            <Link href="/services" className="text-sm text-[#aaa] hover:text-orbit transition-colors">WhatsApp Agents</Link>
            <Link href="/services" className="text-sm text-[#aaa] hover:text-orbit transition-colors">Dashboards</Link>
            <Link href="/services" className="text-sm text-[#aaa] hover:text-orbit transition-colors">SEO</Link>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="font-heading font-semibold text-xs tracking-[0.15em] uppercase text-[#888] mb-3">
              Contact
            </h4>
            <a href="mailto:hello@orbit.agency" className="text-sm text-[#aaa] hover:text-orbit transition-colors">hello@orbit.agency</a>
            <a href="https://wa.me/919876543210" className="text-sm text-[#aaa] hover:text-orbit transition-colors">WhatsApp</a>
            <a href="tel:+919876543210" className="text-sm text-[#aaa] hover:text-orbit transition-colors">+91 98765 43210</a>
          </div>
        </div>

        <div className="mt-12 md:mt-20 pt-6 border-t border-[#222] flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-xs text-[#555] tracking-wide">
            © {new Date().getFullYear()} ORBIT. All rights reserved.
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-[#555] tracking-widest uppercase hover:text-orbit transition-colors">Twitter</a>
            <a href="#" className="text-xs text-[#555] tracking-widest uppercase hover:text-orbit transition-colors">LinkedIn</a>
            <a href="#" className="text-xs text-[#555] tracking-widest uppercase hover:text-orbit transition-colors">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
