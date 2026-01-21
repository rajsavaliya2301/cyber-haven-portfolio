import { motion } from "framer-motion";
import { Shield, Code, Cloud, Network, Terminal as TerminalIcon, Lock } from "lucide-react";

const skillCategories = [
  {
    title: "Security Testing",
    icon: Shield,
    skills: ["Penetration Testing", "AppSec", "OWASP Top 10", "SQLi", "XSS", "CSRF", "Recon"],
  },
  {
    title: "Security Tools",
    icon: TerminalIcon,
    skills: ["Burp Suite", "Nmap", "Metasploit", "Wireshark", "Nessus"],
  },
  {
    title: "Programming",
    icon: Code,
    skills: ["Python", "C++", "Java", "Bash", "Secure Coding"],
  },
  {
    title: "Cloud Security",
    icon: Cloud,
    skills: ["Google Cloud", "IAM", "Security Command Center", "Firewall Rules"],
  },
  {
    title: "Networking",
    icon: Network,
    skills: ["TCP/IP", "Protocols", "Packet Analysis", "Port Scanning"],
  },
  {
    title: "Systems",
    icon: Lock,
    skills: ["Linux", "Windows Security", "Kali Linux"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { duration: 0.5 } 
  }
};

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 md:py-36 relative bg-gradient-to-b from-secondary/10 to-transparent">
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
            Skills & Expertise
          </motion.h2>
          <motion.p 
            variants={cardVariants}
            className="text-muted-foreground mb-16 max-w-2xl"
          >
            A comprehensive toolkit for identifying vulnerabilities and strengthening security postures.
          </motion.p>

          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
          >
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                className="cyber-card p-6 rounded-2xl border border-border/50 group"
                variants={cardVariants}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="icon-glow-container">
                    <category.icon className="w-5 h-5 text-primary group-hover:text-accent transition-colors duration-300" />
                  </div>
                  <h3 className="font-mono font-bold text-foreground">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <motion.span 
                      key={skill} 
                      className="skill-badge"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.05 }}
                      viewport={{ once: true }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
