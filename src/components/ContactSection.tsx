import { motion } from "framer-motion";
import { Mail, Linkedin, MapPin, Send, ArrowUpRight } from "lucide-react";

const contactItems = [
  {
    icon: Mail,
    title: "Email",
    value: "raj23savaliya@gmail.com",
    href: "mailto:raj23savaliya@gmail.com",
    color: "primary",
  },
  {
    icon: Linkedin,
    title: "LinkedIn",
    value: "Connect with me",
    href: "https://www.linkedin.com/in/raj-savaliya-a2468628b",
    color: "accent",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Jamnagar, Gujarat, India",
    href: null,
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

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 md:py-36 relative bg-gradient-to-b from-secondary/10 to-transparent overflow-hidden">
      {/* Background orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="max-w-4xl mx-auto text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.h2 
            variants={itemVariants}
            className="section-heading text-foreground mb-4 inline-block"
          >
            Get In Touch
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-muted-foreground mb-16 max-w-xl mx-auto"
          >
            Interested in collaborating on security projects or have an opportunity? 
            Let's connect and discuss how we can work together.
          </motion.p>

          <motion.div 
            className="grid sm:grid-cols-3 gap-6 mb-14"
            variants={containerVariants}
          >
            {contactItems.map((item, index) => {
              const Wrapper = item.href ? motion.a : motion.div;
              const wrapperProps = item.href ? {
                href: item.href,
                target: item.href.startsWith('http') ? '_blank' : undefined,
                rel: item.href.startsWith('http') ? 'noopener noreferrer' : undefined,
              } : {};

              return (
                <Wrapper
                  key={item.title}
                  {...wrapperProps}
                  className="glass-card p-6 rounded-2xl flex flex-col items-center gap-4 group cursor-pointer"
                  variants={itemVariants}
                  whileHover={{ y: -8, scale: 1.03 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div 
                    className={`icon-glow-container ${item.color === 'accent' ? 'text-accent' : 'text-primary'}`}
                    whileHover={{ rotate: 10 }}
                  >
                    <item.icon className="w-6 h-6" />
                  </motion.div>
                  <div>
                    <h3 className="font-mono font-bold text-foreground mb-1">{item.title}</h3>
                    <p className={`text-sm ${item.href ? 'group-hover:text-primary transition-colors' : ''} text-muted-foreground`}>
                      {item.value}
                    </p>
                  </div>
                  {item.href && (
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity absolute top-4 right-4" />
                  )}
                </Wrapper>
              );
            })}
          </motion.div>

          {/* CTA */}
          <motion.div variants={itemVariants}>
            <motion.a
              href="mailto:raj23savaliya@gmail.com"
              className="btn-cyber-primary inline-flex items-center gap-3 px-10 py-5 rounded-2xl text-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="flex items-center gap-2">
                <Send className="w-5 h-5" />
                Send Message
              </span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
