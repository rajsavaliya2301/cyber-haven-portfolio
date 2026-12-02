import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import CertificationsSection from "@/components/CertificationsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { MotionConfig } from "framer-motion";

const Index = () => {
  return (
    // "user": framer-motion skips transform animations (navbar slide-in, hover lifts) under prefers-reduced-motion
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <div className="min-h-screen bg-background text-foreground">
          <Navbar />
          <main>
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <ExperienceSection />
            <CertificationsSection />
            <ContactSection />
          </main>
          <Footer />
        </div>
      </SmoothScroll>
    </MotionConfig>
  );
};

export default Index;
