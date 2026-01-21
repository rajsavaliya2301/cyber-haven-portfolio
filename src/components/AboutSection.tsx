import { motion } from "framer-motion";
import { Target, Code, Bug, Server } from "lucide-react";

const highlights = [
  { icon: Bug, label: "20+ Security Labs", desc: "Completed", color: "primary" },
  { icon: Target, label: "CTF Challenges", desc: "Active Participant", color: "accent" },
  { icon: Code, label: "Python Tools", desc: "Security Automation", color: "primary" },
  { icon: Server, label: "Cloud Security", desc: "GCP Fundamentals", color: "accent" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const AboutSection = () => {
  return (
    <section id="about" className="py-24 md:py-36 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="max-w-6xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          {/* Section heading */}
          <motion.h2 
            variants={itemVariants}
            className="section-heading text-foreground mb-16"
          >
            About Me
          </motion.h2>

          <div className="grid lg:grid-cols-5 gap-12 items-start">
            {/* Text content */}
            <motion.div 
              className="lg:col-span-3 space-y-6"
              variants={itemVariants}
            >
              <p className="text-lg text-muted-foreground leading-relaxed">
                I am an <span className="text-primary font-semibold">aspiring penetration tester</span> with 
                hands-on experience in <span className="text-foreground font-medium">20+ security labs</span> including 
                SQL Injection, XSS, reconnaissance, and secure application testing.
              </p>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                I actively practice on <span className="text-primary">TryHackMe</span>, Hackerverse CTFs, 
                and build automation tools using Python. I am skilled in
                <span className="text-foreground font-medium"> Burp Suite, Nmap, Metasploit</span>, and cloud security fundamentals.
              </p>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                My goal is to grow as a professional <span className="text-accent font-semibold">ethical hacker</span> and 
                application security engineer, helping organizations strengthen their digital defenses.
              </p>

              {/* Education badge */}
              <motion.div 
                className="mt-10 glass-card p-5 rounded-xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="font-mono text-sm text-primary mb-2">// Education</div>
                <div className="text-foreground font-bold text-lg">
                  B.Tech in Information Technology
                </div>
                <div className="text-muted-foreground">
                  Charotar University of Science and Technology • 2023–2027
                </div>
              </motion.div>
            </motion.div>

            {/* Highlights grid */}
            <motion.div 
              className="lg:col-span-2 grid grid-cols-2 gap-4"
              variants={containerVariants}
            >
              {highlights.map((item, index) => (
                <motion.div
                  key={item.label}
                  className="glass-card p-5 rounded-xl group cursor-pointer"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className={`icon-glow-container inline-flex mb-4 ${item.color === 'accent' ? 'text-accent' : 'text-primary'}`}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div className="font-mono text-sm font-bold text-foreground mb-1">
                    {item.label}
                  </div>
                  <div className="text-xs text-muted-foreground">{item.desc}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
