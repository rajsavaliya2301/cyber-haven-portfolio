import { motion } from "framer-motion";
import { Award, ExternalLink, CheckCircle, BadgeCheck } from "lucide-react";

const certifications = [
  {
    title: "EC-Council Certified Ethical Hacker (CEH) Training",
    issuer: "EC-Council",
    badge: true,
    verifyUrl: "https://aspen.eccouncil.org/VerifyBadge?type=training&a=WsyA6Ocx7jiJetkk42d+3g==",
    icon: "🎯",
    color: "primary",
  },
  {
    title: "Google Cloud Cybersecurity Career Launchpad",
    issuer: "Google Cloud",
    badge: false,
    icon: "☁️",
    color: "accent",
  },
  {
    title: "Cisco Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    badge: false,
    icon: "🔒",
    color: "primary",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, rotateX: -10 },
  visible: { 
    opacity: 1, 
    y: 0, 
    rotateX: 0,
    transition: { duration: 0.5 } 
  }
};

const CertificationsSection = () => {
  return (
    <section id="certifications" className="py-24 md:py-36 relative">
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
            Certifications
          </motion.h2>
          <motion.p 
            variants={cardVariants}
            className="text-muted-foreground mb-16 max-w-2xl"
          >
            Professional certifications and training programs completed.
          </motion.p>

          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
          >
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                className="glass-card rounded-2xl border border-border/50 p-6 group"
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-start justify-between mb-5">
                  <motion.div 
                    className="text-4xl"
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    {cert.icon}
                  </motion.div>
                  <div className={`p-2 rounded-xl ${cert.color === 'accent' ? 'bg-accent/10' : 'bg-primary/10'}`}>
                    <Award className={`w-5 h-5 ${cert.color === 'accent' ? 'text-accent' : 'text-primary'}`} />
                  </div>
                </div>

                <h3 className="font-mono font-bold text-foreground mb-2 leading-tight text-sm">
                  {cert.title}
                </h3>
                
                <p className="text-sm text-muted-foreground mb-5">
                  Issued by <span className={cert.color === 'accent' ? 'text-accent' : 'text-primary'}>{cert.issuer}</span>
                </p>

                <div className="flex items-center gap-2 text-sm text-primary mb-4">
                  <CheckCircle className="w-4 h-4" />
                  <span className="font-mono">Completed</span>
                </div>

                {cert.badge && cert.verifyUrl && (
                  <motion.a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 btn-cyber-outline px-4 py-2.5 rounded-xl text-xs w-full justify-center"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <BadgeCheck className="w-4 h-4" />
                    Verify Badge
                  </motion.a>
                )}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CertificationsSection;
