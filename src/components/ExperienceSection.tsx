import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, Building } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { HudCard } from "@/components/HudCard";
import { reveal } from "@/components/motion/reveal";

const points = [
  { text: "Built Python automation scripts using Pandas, NumPy, and Tkinter for data processing and security workflow automation.", highlight: "Pandas, NumPy, and Tkinter" },
  { text: "Optimized security assessment workflows, achieving 15% performance improvement in automated scanning processes.", highlight: "15% performance improvement" },
  { text: "Applied secure coding practices and conducted code reviews to ensure application security standards were met.", highlight: "secure coding practices" },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionHeading index="04" label="Experience" title="Experience" />

          <motion.div {...reveal()} className="max-w-4xl">
            <HudCard className="p-6 md:p-10">
              <div className="flex flex-col gap-8 md:flex-row">
                <div className="md:w-1/3">
                  <Briefcase aria-hidden="true" className="mb-4 h-6 w-6 text-primary" />

                  <h3 className="mb-2 font-mono text-xl font-bold text-foreground">Cybersecurity Intern</h3>

                  <div className="mb-4 flex items-center gap-2 font-semibold text-primary">
                    <Building aria-hidden="true" className="h-4 w-4" />
                    <span>CODTECH IT Solutions</span>
                  </div>

                  <div className="space-y-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar aria-hidden="true" className="h-4 w-4" />
                      <span>May 2025 – June 2025</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin aria-hidden="true" className="h-4 w-4" />
                      <span>Remote</span>
                    </div>
                  </div>
                </div>

                <div className="md:w-2/3 md:border-l md:border-border md:pl-8">
                  <ul className="space-y-4">
                    {points.map((item) => (
                      <li key={item.highlight} className="flex gap-3">
                        <span aria-hidden="true" className="font-mono text-primary">
                          +
                        </span>
                        <p className="leading-relaxed text-muted-foreground">
                          {item.text.split(item.highlight)[0]}
                          <span className="font-medium text-foreground">{item.highlight}</span>
                          {item.text.split(item.highlight)[1]}
                        </p>
                      </li>
                    ))}
                  </ul>

                  <ul aria-label="Tech stack" className="mt-8 flex flex-wrap gap-2 border-t border-border pt-6">
                    {["Python", "Pandas", "NumPy", "Tkinter", "Security Automation"].map((tech) => (
                      <li key={tech} className="border border-border px-2 py-1 font-mono text-[11px] text-muted-foreground">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </HudCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
