import Link from "next/link";
import { NAV_LINKS } from "@/constants";
import MobileNav from "@/components/ui/MobileNav";
import TitaniumLogo from "@/components/ui/TitaniumLogo";
import Container from "@/components/ui/Container";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-zinc-200">
      <Container as="nav" className="h-14 flex items-center justify-between" aria-label="Main navigation">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 group"
          aria-label="TITANIUM.AI — Home"
        >
          <TitaniumLogo className="w-7 h-7" />
          <span className="font-condensed font-bold text-lg tracking-[0.15em] text-zinc-900 group-hover:text-[#f05a00] transition-colors">
            TITANIUM.AI
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex items-center gap-8" role="list">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="font-condensed font-semibold text-xs tracking-[0.15em] text-zinc-500 hover:text-zinc-900 transition-colors uppercase"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center">
          <Link
            href="#contact"
            className="font-condensed font-bold text-xs tracking-[0.15em] px-5 py-2.5 bg-[#f05a00] text-white hover:bg-[#d94f00] transition-colors"
            aria-label="Get your website — Contact us"
          >
            GET YOUR WEBSITE
          </Link>
        </div>

        {/* Mobile Nav */}
        <MobileNav />
      </Container>
    </header>
  );
}
