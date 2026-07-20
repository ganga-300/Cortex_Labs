import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

export default function Hero() {
  return (
    <section
      id="hero"
      className="bg-white overflow-hidden"
      aria-label="Hero — Titanium.AI"
    >
      <Container className="py-10 md:py-14">
        {/* CSS Grid for primary layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          
          {/* Left Column — Content */}
          <div className="flex flex-col z-20">
            <h1 className="font-condensed font-black leading-[0.85] tracking-tight">
              {/* SELL */}
              <span className="block text-[72px] sm:text-[88px] md:text-[100px] lg:text-[120px] text-zinc-200 uppercase">
                SELL
              </span>

              {/* HARDWARE */}
              <span className="relative block text-[72px] sm:text-[88px] md:text-[100px] lg:text-[120px] text-zinc-300 uppercase w-fit">
                HARDWARE
                {/* Decorative Strikethrough line */}
                <span
                  className="absolute left-0 top-1/2 w-[150%] h-[3px] bg-zinc-300"
                  aria-hidden="true"
                />
              </span>

              {/* WE BUILD THE */}
              <span className="block text-[64px] sm:text-[80px] md:text-[90px] lg:text-[108px] text-zinc-900 uppercase mt-2 md:mt-0">
                WE
              </span>
              <span className="block text-[64px] sm:text-[80px] md:text-[90px] lg:text-[108px] text-zinc-900 uppercase">
                BUILD
              </span>
              <span className="block text-[64px] sm:text-[80px] md:text-[90px] lg:text-[108px] text-zinc-900 uppercase">
                THE
              </span>

              {/* SOFTWARE */}
              <span className="inline-block bg-[#f05a00] text-white text-[64px] sm:text-[80px] md:text-[90px] lg:text-[108px] uppercase px-2 leading-[1.05]">
                SOFTWARE
              </span>
            </h1>

            {/* Description */}
            <p className="mt-8 text-sm md:text-base text-zinc-500 leading-relaxed max-w-sm">
              The only digital setup made for local PC shops. Get a professional
              website that syncs your stock automatically and helps you sell across
              India.
            </p>

            {/* CTA Button */}
            <div className="mt-8 mb-4">
              <Link
                href="#contact"
                className="inline-flex items-center gap-3 bg-zinc-900 text-white font-condensed font-bold text-sm tracking-[0.15em] px-7 py-4 hover:bg-zinc-700 transition-colors group"
                aria-label="Start your store — contact us"
              >
                START YOUR STORE
                <span
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  →
                </span>
              </Link>
            </div>
          </div>

          {/* Right Column — Image */}
          <div className="flex justify-center md:justify-end items-center mt-6 md:mt-0 z-10 w-full h-full">
            <div className="relative w-full max-w-[500px] aspect-[4/3] border border-zinc-200 overflow-hidden">
              <Image
                src="/images/motherboard.jpg"
                alt="ASUS TUF Gaming Z590 motherboard — professional gaming hardware"
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-cover grayscale"
                priority
              />
            </div>
          </div>

        </div>
      </Container>

      {/* Bottom divider */}
      <div className="border-t-2 border-[#f05a00]" />
    </section>
  );
}
