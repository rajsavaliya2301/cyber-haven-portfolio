import { Mic, Radio, Shield, FileText, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "HackSpeak",
    subtitle: "Cybersecurity Voice Assistant",
    icon: Mic,
    description: "An AI-powered voice-based security assistant designed to streamline penetration testing workflows.",
    features: [
      "Voice-based phishing detection and alerts",
      "Automated Wi-Fi network auditing",
      "Nmap scanning with voice commands",
      "Port enumeration and basic exploit checks",
      "Python-based recon automation",
    ],
    tags: ["Python", "Speech Recognition", "Nmap", "Security Automation"],
    color: "primary",
  },
  {
    title: "Interactive Honeypot",
    subtitle: "Attack Detection System",
    icon: Radio,
    description: "A custom-built honeypot system to detect, log, and analyze suspicious network activity in real-time.",
    features: [
      "Real-time attack logging and monitoring",
      "Interactive attacker engagement simulation",
      "Exportable attack data for analysis",
      "Custom rule configuration",
      "Dashboard for threat visualization",
    ],
    tags: ["Python", "Network Security", "Threat Detection", "Logging"],
    color: "accent",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-heading text-foreground mb-4 fade-in-up">
            Projects
          </h2>
          <p className="text-muted-foreground mb-12 max-w-2xl fade-in-up" style={{ animationDelay: '0.1s' }}>
            Security tools and systems built to enhance defensive and offensive capabilities.
          </p>

          <div className="grid lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className="cyber-card rounded-2xl border border-border overflow-hidden fade-in-up group"
                style={{ animationDelay: `${0.2 + index * 0.15}s` }}
              >
                {/* Header */}
                <div className="p-6 pb-4 border-b border-border">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-xl ${project.color === 'primary' ? 'bg-primary/10' : 'bg-accent/10'}`}>
                      <project.icon className={`w-6 h-6 ${project.color === 'primary' ? 'text-primary' : 'text-accent'}`} />
                    </div>
                    <button className="p-2 rounded-lg hover:bg-secondary transition-colors opacity-0 group-hover:opacity-100">
                      <ExternalLink className="w-4 h-4 text-muted-foreground" />
                    </button>
                  </div>
                  <h3 className="font-mono text-xl font-bold text-foreground mb-1">
                    {project.title}
                  </h3>
                  <p className={`text-sm font-medium ${project.color === 'primary' ? 'text-primary' : 'text-accent'}`}>
                    {project.subtitle}
                  </p>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-muted-foreground mb-5 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    {project.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm">
                        <span className="text-primary mt-1">▹</span>
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-mono rounded-full border border-border bg-secondary/50 text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
