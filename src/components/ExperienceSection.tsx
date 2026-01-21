import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, ArrowRight, Building } from "lucide-react";

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 md:py-36 relative bg-gradient-to-b from-transparent via-secondary/10 to-transparent">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-heading text-foreground mb-16"
          >
            Experience
          </motion.h2>

          {/* Experience card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Gradient glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-primary rounded-2xl opacity-20 blur-xl" />
            
            <div className="relative cyber-card rounded-2xl border border-border/50 p-8 md:p-10">
              <div className="flex flex-col md:flex-row gap-8">
                {/* Left side - Company info */}
                <div className="md:w-1/3">
                  <motion.div 
                    className="icon-glow-container inline-flex mb-4"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <Briefcase className="w-8 h-8 text-primary" />
                  </motion.div>
                  
                  <h3 className="font-mono text-xl font-bold text-foreground mb-2">
                    Cybersecurity Intern
                  </h3>
                  
                  <div className="flex items-center gap-2 text-primary font-semibold mb-4">
                    <Building className="w-4 h-4" />
                    <span>CODTECH IT Solutions</span>
                  </div>
                  
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-accent" />
                      <span>May 2025 – June 2025</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-accent" />
                      <span>Remote</span>
                    </div>
                  </div>
                </div>

                {/* Right side - Details */}
                <div className="md:w-2/3 md:border-l md:border-border/50 md:pl-8">
                  <div className="space-y-4">
                    {[
                      { text: "Built Python automation scripts using Pandas, NumPy, and Tkinter for data processing and security workflow automation.", highlight: "Pandas, NumPy, and Tkinter" },
                      { text: "Optimized security assessment workflows, achieving 15% performance improvement in automated scanning processes.", highlight: "15% performance improvement" },
                      { text: "Applied secure coding practices and conducted code reviews to ensure application security standards were met.", highlight: "secure coding practices" },
                    ].map((item, i) => (
                      <motion.div 
                        key={i}
                        className="flex items-start gap-3 group"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.15 }}
                      >
                        <ArrowRight className="w-4 h-4 text-primary mt-1.5 shrink-0 group-hover:translate-x-1 transition-transform" />
                        <p className="text-muted-foreground leading-relaxed">
                          {item.text.split(item.highlight)[0]}
                          <span className="text-foreground font-medium">{item.highlight}</span>
                          {item.text.split(item.highlight)[1]}
                        </p>
                      </motion.div>
                    ))}
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-border/50">
                    {["Python", "Pandas", "NumPy", "Tkinter", "Security Automation"].map((tech, i) => (
                      <motion.span 
                        key={tech} 
                        className="skill-badge"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
