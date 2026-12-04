import { motion } from "framer-motion";
import { Shield, Code, Cloud, Network, Terminal as TerminalIcon, Lock } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { HudCard } from "@/components/HudCard";
import { reveal } from "@/components/motion/reveal";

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

const SkillsSection = () => {
  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            index="02"
            label="Skills"
            title="Skills & Expertise"
            subtitle="A comprehensive toolkit for identifying vulnerabilities and strengthening security postures."
          />

          <motion.div {...reveal()} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((category) => (
              <HudCard key={category.title} className="p-6">
                <div className="mb-5 flex items-center gap-3">
                  <category.icon aria-hidden="true" className="h-5 w-5 text-primary" />
                  <h3 className="font-mono font-bold text-foreground">{category.title}</h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li key={skill} className="border border-border px-2 py-1 font-mono text-[11px] text-muted-foreground">
                      {skill}
                    </li>
                  ))}
                </ul>
              </HudCard>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
