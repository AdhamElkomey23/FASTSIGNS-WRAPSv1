import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Portfolio } from "@/components/sections/Portfolio";
import { Services } from "@/components/sections/Services";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <Portfolio />
      <Services />
      <Contact />
      
      <footer className="py-8 border-t border-white/5 text-center">
        <p className="text-muted-foreground text-xs font-mono uppercase tracking-widest">
          © {new Date().getFullYear()} FastSigns&Wraps. Design Only. No Print.
        </p>
      </footer>
    </div>
  );
}
