import { Target, Code, Bug, Server } from "lucide-react";

const highlights = [
  { icon: Bug, label: "20+ Security Labs", desc: "Completed" },
  { icon: Target, label: "CTF Challenges", desc: "Active Participant" },
  { icon: Code, label: "Python Tools", desc: "Security Automation" },
  { icon: Server, label: "Cloud Security", desc: "GCP Fundamentals" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section heading */}
          <h2 className="section-heading text-foreground mb-12 fade-in-up">
            About Me
          </h2>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Text content */}
            <div className="space-y-6 fade-in-up" style={{ animationDelay: '0.2s' }}>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I am an <span className="text-primary font-semibold">aspiring penetration tester</span> with 
                hands-on experience in <span className="text-foreground">20+ security labs</span> including 
                SQL Injection, XSS, reconnaissance, and secure application testing.
              </p>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                I actively practice on <span className="text-primary">TryHackMe</span>, Hackerverse CTFs, 
                and build automation tools using Python. I am skilled in 
                <span className="text-foreground"> Burp Suite, Nmap, Metasploit</span>, and cloud security fundamentals.
              </p>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                My goal is to grow as a professional <span className="text-primary font-semibold">ethical hacker</span> and 
                application security engineer, helping organizations strengthen their digital defenses.
              </p>

              {/* Education badge */}
              <div className="mt-8 p-4 rounded-lg border border-border bg-secondary/30">
                <div className="font-mono text-sm text-primary mb-1"># Education</div>
                <div className="text-foreground font-semibold">
                  B.Tech in Information Technology
                </div>
                <div className="text-muted-foreground text-sm">
                  Charotar University of Science and Technology (2023–2027)
                </div>
              </div>
            </div>

            {/* Highlights grid */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <div
                  key={item.label}
                  className="cyber-card p-6 rounded-xl border border-border fade-in-up"
                  style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                >
                  <item.icon className="w-8 h-8 text-primary mb-4 pulse-glow" />
                  <div className="font-mono text-lg font-bold text-foreground mb-1">
                    {item.label}
                  </div>
                  <div className="text-sm text-muted-foreground">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
