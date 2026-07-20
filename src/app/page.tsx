import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import OldVsNew from "@/components/sections/OldVsNew";
import Results from "@/components/sections/Results";
import Team from "@/components/sections/Team";
import Pricing from "@/components/sections/Pricing";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";
import CursorProvider from "@/components/ui/CursorProvider";

export default function Home() {
  return (
    <>
      <CursorProvider />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <OldVsNew />
        <Results />
        <Team />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
