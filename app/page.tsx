import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { SkillsSection } from "@/components/skills-section"
import { ProjectsSection } from "@/components/projects-section"
import { EducationSection } from "@/components/education-section"
import { CertificationsSection } from "@/components/certifications-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { ThreeBackground } from "@/components/three-background"
import { ScrollReveal } from "@/components/scroll-reveal"

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <ThreeBackground />
      <Navigation />

      <ScrollReveal direction="fade" duration={1200}>
        <HeroSection />
      </ScrollReveal>

      <ScrollReveal direction="up" delay={100}>
        <AboutSection />
      </ScrollReveal>

      <ScrollReveal direction="left" delay={200}>
        <SkillsSection />
      </ScrollReveal>

      <ScrollReveal direction="right" delay={150}>
        <ProjectsSection />
      </ScrollReveal>

      <ScrollReveal direction="up" delay={100}>
        <EducationSection />
      </ScrollReveal>

      <ScrollReveal direction="scale" delay={200}>
        <CertificationsSection />
      </ScrollReveal>

      <ScrollReveal direction="up" delay={100}>
        <ContactSection />
      </ScrollReveal>

      <ScrollReveal direction="fade" delay={50}>
        <Footer />
      </ScrollReveal>
    </main>
  )
}
