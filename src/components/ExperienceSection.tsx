import { Briefcase, Calendar, MapPin, ArrowRight } from "lucide-react";

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-20 md:py-32 relative bg-secondary/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-heading text-foreground mb-12 fade-in-up">
            Experience
          </h2>

          {/* Experience card */}
          <div
            className="cyber-card rounded-2xl border border-border p-8 fade-in-up"
            style={{ animationDelay: '0.2s' }}
          >
            <div className="flex flex-col md:flex-row md:items-start gap-6">
              {/* Icon */}
              <div className="p-4 rounded-xl bg-primary/10 shrink-0 self-start">
                <Briefcase className="w-8 h-8 text-primary" />
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                  <div>
                    <h3 className="font-mono text-xl font-bold text-foreground">
                      Cybersecurity Intern
                    </h3>
                    <p className="text-primary font-semibold">CODTECH IT Solutions</p>
                  </div>
                  <div className="flex flex-col sm:items-end gap-1">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>May 2025 – June 2025</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>Remote</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 mt-6">
                  <div className="flex items-start gap-3">
                    <ArrowRight className="w-4 h-4 text-primary mt-1 shrink-0" />
                    <p className="text-muted-foreground">
                      Built Python automation scripts using <span className="text-foreground">Pandas, NumPy, and Tkinter</span> for 
                      data processing and security workflow automation.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <ArrowRight className="w-4 h-4 text-primary mt-1 shrink-0" />
                    <p className="text-muted-foreground">
                      Optimized security assessment workflows, achieving <span className="text-primary font-semibold">15% performance improvement</span> in 
                      automated scanning processes.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <ArrowRight className="w-4 h-4 text-primary mt-1 shrink-0" />
                    <p className="text-muted-foreground">
                      Applied <span className="text-foreground">secure coding practices</span> and conducted code reviews 
                      to ensure application security standards were met.
                    </p>
                  </div>
                </div>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-border">
                  {["Python", "Pandas", "NumPy", "Tkinter", "Security Automation"].map((tech) => (
                    <span key={tech} className="skill-badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
