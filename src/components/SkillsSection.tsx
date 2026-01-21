import { Shield, Code, Cloud, Network, Terminal as TerminalIcon, Lock } from "lucide-react";

const skillCategories = [
  {
    title: "Security Testing",
    icon: Shield,
    skills: ["Penetration Testing", "AppSec", "OWASP Top 10", "SQLi", "XSS", "CSRF", "Recon & Scanning"],
  },
  {
    title: "Security Tools",
    icon: TerminalIcon,
    skills: ["Burp Suite", "Nmap", "Metasploit", "Wireshark", "Nessus"],
  },
  {
    title: "Programming",
    icon: Code,
    skills: ["Python", "C++", "Java", "Bash Scripting", "Secure Coding"],
  },
  {
    title: "Cloud & Infrastructure",
    icon: Cloud,
    skills: ["Google Cloud Security", "IAM", "Security Command Center", "Firewall Rules"],
  },
  {
    title: "Networking",
    icon: Network,
    skills: ["TCP/IP", "Network Protocols", "Packet Analysis", "Port Scanning"],
  },
  {
    title: "Operating Systems",
    icon: Lock,
    skills: ["Linux Administration", "Windows Security", "Kali Linux"],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 md:py-32 relative bg-secondary/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-heading text-foreground mb-4 fade-in-up">
            Skills & Expertise
          </h2>
          <p className="text-muted-foreground mb-12 max-w-2xl fade-in-up" style={{ animationDelay: '0.1s' }}>
            A comprehensive toolkit for identifying vulnerabilities and strengthening security postures.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => (
              <div
                key={category.title}
                className="cyber-card p-6 rounded-xl border border-border fade-in-up group"
                style={{ animationDelay: `${0.2 + index * 0.1}s` }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <category.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-mono font-bold text-foreground">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span key={skill} className="skill-badge">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
