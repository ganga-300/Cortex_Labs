"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "Pricing", href: "/pricing" },
  { name: "Contact", href: "/contact" },
];

export const Navbar = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-shadow duration-300 bg-white/95 backdrop-blur-md ${
          scrolled ? "shadow-[0_1px_0_rgba(0,0,0,0.08)]" : ""
        }`}
      >
        <div className="container mx-auto px-6 md:px-16 w-full max-w-[1400px]">
          <div className="flex items-center justify-between h-[72px]">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 font-heading font-bold text-[1.375rem] tracking-wider uppercase text-foreground"
            >
              <span className="w-2 h-2 bg-orbit rounded-full inline-block"></span>
              ORBIT
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`relative font-heading font-medium text-[0.8125rem] tracking-[0.08em] uppercase transition-colors duration-300 ${
                      isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                    } group`}
                  >
                    {link.name}
                    <span
                      className={`absolute -bottom-1 left-0 h-[1.5px] bg-orbit transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    ></span>
                  </Link>
                );
              })}
              <Link
                href="/contact"
                className="px-6 py-2.5 bg-orbit text-white font-heading font-semibold text-xs tracking-[0.1em] uppercase transition-colors duration-300 hover:bg-orbit-dark"
              >
                Start a Project
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden flex flex-col gap-[5px] p-1 cursor-pointer w-7"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span
                className={`block w-full h-[1.5px] bg-foreground transition-transform duration-300 ${
                  mobileMenuOpen ? "translate-y-[6.5px] rotate-45" : ""
                }`}
              ></span>
              <span
                className={`block w-full h-[1.5px] bg-foreground transition-opacity duration-300 ${
                  mobileMenuOpen ? "opacity-0" : ""
                }`}
              ></span>
              <span
                className={`block w-full h-[1.5px] bg-foreground transition-transform duration-300 ${
                  mobileMenuOpen ? "-translate-y-[6.5px] -rotate-45" : ""
                }`}
              ></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-[72px] z-40 bg-white px-6 py-12 flex flex-col md:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`font-heading font-bold text-4xl uppercase tracking-tight py-4 border-b border-border transition-colors ${
                  pathname === link.href ? "text-orbit" : "text-foreground hover:text-orbit"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
