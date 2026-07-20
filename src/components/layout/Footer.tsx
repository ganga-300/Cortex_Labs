import Link from "next/link";
import TitaniumLogo from "@/components/ui/TitaniumLogo";
import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-zinc-200 py-6">
      <Container className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2"
          aria-label="TITANIUM.AI — Home"
        >
          <TitaniumLogo className="w-6 h-6" />
          <span className="font-condensed font-bold text-base tracking-[0.15em] text-zinc-900">
            TITANIUM.AI
          </span>
        </Link>

        {/* Copyright */}
        <p className="text-xs tracking-widest text-zinc-400 font-condensed text-center">
          © 2024 TITANIUM DIGITAL // HELPING PC SHOPS GROW.
        </p>

        {/* Links */}
        <nav aria-label="Footer navigation">
          <ul className="flex items-center gap-6" role="list">
            {[
              { label: "PRIVACY", href: "#" },
              { label: "TERMS", href: "#" },
              { label: "SUPPORT", href: "#contact" },
            ].map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-xs tracking-widest text-zinc-500 hover:text-zinc-900 transition-colors font-condensed font-semibold"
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
