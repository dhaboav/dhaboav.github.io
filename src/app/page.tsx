import { AboutSection } from '@/features/portfolio/components/about-section/about-section';
import { ContactSection } from '@/features/portfolio/components/contact-section/contact-section';
import { ExperienceSection } from '@/features/portfolio/components/experience-section/experience-section';
import { HeroSection } from '@/features/portfolio/components/hero-section/hero-section';
import { ProjectSection } from '@/features/portfolio/components/project-section/project-section';

export default function Homepage() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectSection />
      <ContactSection />
    </main>
  );
}
