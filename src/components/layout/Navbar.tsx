import Link from "next/link";
import { NAV_LINKS } from "@/constants";
import MobileNav from "@/components/ui/MobileNav";
import OrbitLogo from "@/components/ui/TitaniumLogo";
import Container from "@/components/ui/Container";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-zinc-100">
      <Container as="nav" className="h-24 flex items-center justify-between" aria-label="Main navigation">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 group"
          aria-label="Orbit — Home"
        >
          <OrbitLogo className="w-10 h-10 text-[#FF5500]" />
          <span className="font-condensed font-bold text-3xl tracking-tighter text-zinc-900 uppercase italic">
            ORBIT
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-12" role="list">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="font-condensed font-semibold text-[13px] tracking-[0.15em] text-zinc-400 hover:text-[#FF5500] transition-colors uppercase"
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
            className="font-condensed font-bold text-[12px] tracking-[0.2em] px-10 py-4 bg-[#111111] text-white hover:bg-[#FF5500] transition-all uppercase"
          >
            START PROJECT
          </Link>
        </div>

        {/* Mobile Nav */}
        <MobileNav />
      </Container>
    </header>
  );
}
