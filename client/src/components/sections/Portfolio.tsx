import { motion } from "framer-motion";
import raceCar from "@assets/generated_images/racing_livery_wrap_on_a_drift_car.png";
import commercialVan from "@assets/generated_images/commercial_van_with_clean_branding_wrap.png";
import luxuryCar from "@assets/generated_images/luxury_sedan_iridescent_color_change_wrap.png";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Drift Team Livery",
    category: "Racing",
    image: raceCar,
    size: "col-span-1 md:col-span-2 row-span-2",
  },
  {
    id: 2,
    title: "Tech Fleet Branding",
    category: "Commercial",
    image: commercialVan,
    size: "col-span-1 row-span-1",
  },
  {
    id: 3,
    title: "Iridescent Shift",
    category: "Color Change",
    image: luxuryCar,
    size: "col-span-1 row-span-1",
  },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-primary font-mono tracking-widest uppercase text-sm mb-2">Selected Works</h2>
            <h3 className="text-4xl md:text-5xl font-bold uppercase tracking-tight">Recent Projects</h3>
          </div>
          <button className="text-sm font-mono uppercase tracking-widest hover:text-primary transition-colors flex items-center gap-2">
            View All Projects <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px] md:auto-rows-[400px]">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group relative overflow-hidden bg-card ${project.size}`}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <span className="text-primary font-mono text-xs uppercase tracking-wider mb-2">
                  {project.category}
                </span>
                <h4 className="text-2xl font-bold text-white uppercase tracking-tighter">
                  {project.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
