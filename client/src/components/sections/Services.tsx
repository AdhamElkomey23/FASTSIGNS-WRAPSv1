import { motion } from "framer-motion";
import { Palette, Truck, Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Truck,
    title: "Commercial Fleet",
    description: "Consistent, high-impact branding for business vehicles. Turn your fleet into mobile billboards.",
  },
  {
    icon: Zap,
    title: "Racing Liveries",
    description: "Aggressive, dynamic designs for drift, track, and rally cars. Stand out on the starting grid.",
  },
  {
    icon: Palette,
    title: "Color Change",
    description: "Unique custom textures, patterns, and color combinations for personal luxury vehicles.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-card border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-primary font-mono tracking-widest uppercase text-sm mb-4">Our Expertise</h2>
          <h3 className="text-4xl font-bold uppercase tracking-tight">Design Services</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 border border-white/5 bg-background/50 hover:bg-background hover:border-primary/50 transition-colors duration-300 group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-sm flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-black transition-colors duration-300">
                <service.icon size={24} />
              </div>
              <h4 className="text-xl font-bold mb-4 font-mono uppercase">{service.title}</h4>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <Button 
            asChild
            size="lg" 
            className="bg-primary text-black hover:bg-black hover:text-primary hover:border-primary border border-transparent font-bold text-lg px-12 h-16 rounded-none uppercase tracking-widest transition-all duration-300 group"
            data-testid="button-services-cta"
          >
            <a href="#contact">
              Start Your Design <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
