import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import blueprintImg from "@assets/generated_images/blueprint_design_of_a_supercar_wrap.png";

const stats = [
  { label: "Design Ready", value: "24-48h" },
  { label: "Global Clients", value: "150+" },
  { label: "Precision Rate", value: "100%" },
];

export function About() {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-primary font-mono tracking-widest uppercase text-sm mb-4">The Studio</h2>
            <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6 leading-none">
              Precision Design <br />
              <span className="text-stroke text-transparent">Digital Craftsmanship</span>
            </h3>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Based in the USA, FastSigns&Wraps is a specialized digital design studio focused exclusively on vehicle branding. We don't print, and we don't install—we focus 100% of our energy on creating the most aggressive, professional, and impactful wrap designs in the industry.
            </p>
            
            <ul className="space-y-4 mb-10">
              {["Custom blueprints for any vehicle model", "High-resolution print-ready vector files", "Commercial, racing, and luxury specialization"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-mono uppercase tracking-wide">
                  <CheckCircle2 className="text-primary w-5 h-5" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-10">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold font-mono text-primary">{stat.value}</div>
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square bg-card border border-white/5 relative overflow-hidden group">
               <img 
                 src={blueprintImg} 
                 alt="Precision Blueprint Design" 
                 className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700"
               />
               <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent z-10 pointer-events-none" />
               <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className="text-[200px] font-black text-white/5 select-none font-mono">FSW</span>
               </div>
               {/* Decorative elements */}
               <div className="absolute top-10 right-10 w-20 h-[1px] bg-primary/50" />
               <div className="absolute bottom-10 left-10 w-20 h-[1px] bg-primary/50" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 blur-3xl rounded-full" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
