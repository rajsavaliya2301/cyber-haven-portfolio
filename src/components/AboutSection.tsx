import { motion } from "framer-motion";
import { Target, Code, Bug, Server } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { HudCard } from "@/components/HudCard";
import { reveal, revealItem } from "@/components/motion/reveal";

const highlights = [
  { icon: Bug, label: "20+ Security Labs", desc: "Completed" },
  { icon: Target, label: "CTF Challenges", desc: "Active Participant" },
  { icon: Code, label: "Python Tools", desc: "Security Automation" },
  { icon: Server, label: "Cloud Security", desc: "GCP Fundamentals" },
];

const AboutSection = () => {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionHeading index="01" label="About" title="About Me" />

          <motion.div {...reveal()} className="grid items-start gap-12 lg:grid-cols-5">
            <motion.div variants={revealItem} className="space-y-6 lg:col-span-3">
              <p className="text-lg leading-relaxed text-muted-foreground">
                I am an <span className="font-semibold text-primary">aspiring penetration tester</span> with
                hands-on experience in <span className="font-medium text-foreground">20+ security labs</span> including
                SQL Injection, XSS, reconnaissance, and secure application testing.
              </p>

              <p className="text-lg leading-relaxed text-muted-foreground">
                I actively practice on <span className="text-primary">TryHackMe</span>, Hackerverse CTFs,
                and build automation tools using Python. I am skilled in
                <span className="font-medium text-foreground"> Burp Suite, Nmap, Metasploit</span>, and cloud security fundamentals.
              </p>

              <p className="text-lg leading-relaxed text-muted-foreground">
                My goal is to grow as a professional <span className="font-semibold text-primary">ethical hacker</span> and
                application security engineer, helping organizations strengthen their digital defenses.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-2">
              {highlights.map((item) => (
                <HudCard key={item.label} className="p-5">
                  <item.icon aria-hidden="true" className="mb-4 h-5 w-5 text-primary" />
                  <div className="mb-1 font-mono text-sm font-bold text-foreground">{item.label}</div>
                  <div className="text-xs text-muted-foreground">{item.desc}</div>
                </HudCard>
              ))}

              <HudCard className="col-span-2 p-5">
                <div className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-primary">// Education</div>
                <div className="text-lg font-bold text-foreground">B.Tech in Information Technology</div>
                <div className="text-sm text-muted-foreground">
                  Charotar University of Science and Technology • 2023–2027
                </div>
              </HudCard>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
