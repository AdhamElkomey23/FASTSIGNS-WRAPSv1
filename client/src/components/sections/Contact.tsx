import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Instagram, Mail, MessageSquare } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-primary font-mono tracking-widest uppercase text-sm mb-4">Get In Touch</h2>
            <h3 className="text-5xl md:text-6xl font-black uppercase tracking-tighter mb-8">
              Ready to <br />
              Transform?
            </h3>
            <p className="text-muted-foreground text-lg mb-10 max-w-md">
              We provide the design files. You handle the print and install. 
              Let's create something iconic for your vehicle.
            </p>

            <div className="space-y-6">
              <a href="#" className="flex items-center gap-4 text-xl font-mono hover:text-primary transition-colors group" data-testid="link-instagram">
                <div className="w-12 h-12 border border-white/10 rounded-full flex items-center justify-center group-hover:border-primary transition-colors">
                  <Instagram className="w-5 h-5" />
                </div>
                @fastsignswraps
              </a>
              <a href="#" className="flex items-center gap-4 text-xl font-mono hover:text-primary transition-colors group" data-testid="link-email">
                <div className="w-12 h-12 border border-white/10 rounded-full flex items-center justify-center group-hover:border-primary transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                hello@fastsignswraps.com
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card/50 backdrop-blur-sm p-8 border border-white/5"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Name</label>
                  <Input 
                    placeholder="Your Name" 
                    className="bg-background/50 border-white/10 focus:border-primary h-12 rounded-none"
                    data-testid="input-name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Email</label>
                  <Input 
                    placeholder="your@email.com" 
                    className="bg-background/50 border-white/10 focus:border-primary h-12 rounded-none"
                    data-testid="input-email"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Project Type</label>
                <select 
                  className="flex h-12 w-full items-center justify-between rounded-none border border-white/10 bg-background/50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  data-testid="select-project-type"
                >
                  <option>Commercial Fleet</option>
                  <option>Racing Livery</option>
                  <option>Color Change / Custom</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Details</label>
                <Textarea 
                  placeholder="Tell us about your vehicle and vision..." 
                  className="bg-background/50 border-white/10 focus:border-primary min-h-[150px] rounded-none resize-none"
                  data-testid="textarea-details"
                />
              </div>

              <Button 
                size="lg" 
                className="w-full h-14 bg-primary text-black hover:bg-black hover:text-primary hover:border-primary border border-transparent font-bold uppercase tracking-wider rounded-none"
                data-testid="button-submit"
              >
                Send Inquiry <MessageSquare className="ml-2 w-4 h-4" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
