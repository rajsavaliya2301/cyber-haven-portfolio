import { motion } from "framer-motion";
import { Mic, Radio, Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "HackSpeak",
    subtitle: "Cybersecurity Voice Assistant",
    icon: Mic,
    description: "An AI-powered voice-based security assistant designed to streamline penetration testing workflows.",
    features: [
      "Voice-based phishing detection",
      "Automated Wi-Fi auditing",
      "Nmap scanning with voice commands",
      "Python-based recon automation",
    ],
    tags: ["Python", "Speech Recognition", "Nmap", "Security"],
    gradient: "from-primary to-neon-cyan",
  },
  {
    title: "Interactive Honeypot",
    subtitle: "Attack Detection System",
    icon: Radio,
    description: "A custom-built honeypot system to detect, log, and analyze suspicious network activity in real-time.",
    features: [
      "Real-time attack logging",
      "Interactive attacker simulation",
      "Exportable attack data",
      "Threat visualization dashboard",
    ],
    tags: ["Python", "Network Security", "Threat Detection"],
    gradient: "from-accent to-cyber-pink",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6 } 
  }
};

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 md:py-36 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-gradient-to-tr from-accent/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="max-w-6xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.h2 
            variants={cardVariants}
            className="section-heading text-foreground mb-4"
          >
            Projects
          </motion.h2>
          <motion.p 
            variants={cardVariants}
            className="text-muted-foreground mb-16 max-w-2xl"
          >
            Security tools and systems built to enhance defensive and offensive capabilities.
          </motion.p>

          <motion.div 
            className="grid lg:grid-cols-2 gap-8"
            variants={containerVariants}
          >
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                className="group relative"
                variants={cardVariants}
              >
                {/* Gradient border effect */}
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${project.gradient} rounded-2xl opacity-0 group-hover:opacity-100 blur transition-all duration-500`} />
                
                <div className="relative cyber-card rounded-2xl border border-border/50 overflow-hidden h-full">
                  {/* Header with gradient */}
                  <div className={`p-6 pb-4 bg-gradient-to-r ${project.gradient} bg-opacity-10`}>
                    <div className="flex items-start justify-between mb-4">
                      <motion.div 
                        className="p-3 rounded-xl bg-background/80 backdrop-blur-sm"
                        whileHover={{ rotate: 10, scale: 1.1 }}
                        transition={{ duration: 0.3 }}
                      >
                        <project.icon className="w-6 h-6 text-foreground" />
                      </motion.div>
                      <div className="flex gap-2">
                        <motion.button 
                          className="p-2 rounded-lg bg-background/50 hover:bg-background/80 transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Github className="w-4 h-4 text-muted-foreground" />
                        </motion.button>
                        <motion.button 
                          className="p-2 rounded-lg bg-background/50 hover:bg-background/80 transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <ExternalLink className="w-4 h-4 text-muted-foreground" />
                        </motion.button>
                      </div>
                    </div>
                    <h3 className="font-mono text-xl font-bold text-foreground mb-1">
                      {project.title}
                    </h3>
                    <p className={`text-sm font-medium bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent`}>
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Content */}
                  <div className="p-6 pt-4">
                    <p className="text-muted-foreground mb-5 leading-relaxed text-sm">
                      {project.description}
                    </p>

                    <div className="space-y-2 mb-6">
                      {project.features.map((feature, i) => (
                        <motion.div 
                          key={i} 
                          className="flex items-center gap-2 text-sm"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          viewport={{ once: true }}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          <span className="text-muted-foreground">{feature}</span>
                        </motion.div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs font-mono rounded-full border border-border/50 bg-secondary/30 text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
