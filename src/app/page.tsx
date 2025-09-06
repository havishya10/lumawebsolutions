import { HeroSection } from '@/components/sections/hero-section';
import { ServicesSection } from '@/components/sections/services-section';
import { ProjectsSection } from '@/components/sections/projects-section';
import { TestimonialsSection } from '@/components/sections/testimonials-section';
import { ContactSection } from '@/components/sections/contact-section';
import { SectionWrapper } from '@/components/section-wrapper';

export default function Home() {
  return (
    <div className="flex flex-col">
      <SectionWrapper id="home" theme="home">
        <HeroSection />
      </SectionWrapper>
      <SectionWrapper id="services" theme="services">
        <ServicesSection />
      </SectionWrapper>
      <SectionWrapper id="projects" theme="projects">
        <ProjectsSection />
      </SectionWrapper>
      <SectionWrapper id="testimonials" theme="testimonials">
        <TestimonialsSection />
      </SectionWrapper>
      <SectionWrapper id="contact" theme="contact">
        <ContactSection />
      </SectionWrapper>
    </div>
  );
}
