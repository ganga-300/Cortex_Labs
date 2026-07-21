import Link from "next/link";
import OrbitLogo from "@/components/ui/TitaniumLogo";
import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-zinc-100 py-24">
      <Container className="flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Logo Section */}
        <Link
          href="/"
          className="flex items-center gap-3"
          aria-label="Orbit — Home"
        >
          <OrbitLogo className="w-10 h-10 text-[#FF5500]" />
          <span className="font-condensed font-bold text-3xl tracking-tighter text-zinc-900 uppercase italic">
            ORBIT
          </span>
        </Link>

        {/* Copyright */}
        <div className="flex flex-col items-center gap-2">
          <p className="text-[11px] tracking-[0.4em] text-zinc-400 font-condensed font-bold uppercase">
            © 2024 ORBIT DIGITAL // PREMIUM SYSTEMS.
          </p>
        </div>

        {/* Links */}
        <nav aria-label="Footer navigation">
          <ul className="flex items-center gap-10" role="list">
            {[
              { label: "STATUS", href: "#" },
              { label: "SECURITY", href: "#" },
              { label: "VENDOR", href: "#" },
            ].map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-[11px] tracking-[0.3em] text-zinc-400 hover:text-zinc-900 transition-colors font-condensed font-bold uppercase"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
