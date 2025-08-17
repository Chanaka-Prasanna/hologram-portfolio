import Header from "@/components/Header";
import HeroCard from "@/components/HeroCard";
import ProjectsSection from "@/components/ProjectsSection";
import AboutSection from "@/components/AboutSection";
import SkillsShowcase from "@/components/SkillsShowcase";
import ExperienceSection from "@/components/ExperienceSection";
import BlogSection from "@/components/BlogSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-dvh">
      <Header />
      <section id="hero" className="container mx-auto px-6 sm:px-8 pt-28 pb-20">
        <HeroCard />
      </section>
      <section id="about" className="container mx-auto px-6 sm:px-8 py-20">
        <AboutSection />
      </section>
      <section id="skills" className="container mx-auto px-6 sm:px-8 py-20">
        <SkillsShowcase />
      </section>
      <section id="projects" className="container mx-auto px-6 sm:px-8 py-20">
        <ProjectsSection />
      </section>
      <section id="experience" className="container mx-auto px-6 sm:px-8 py-20">
        <ExperienceSection />
      </section>
      <section id="blog" className="container mx-auto px-6 sm:px-8 py-20">
        <BlogSection />
      </section>
      <section id="contact" className="container mx-auto px-6 sm:px-8 py-20">
        <ContactSection />
      </section>
      <Footer />
    </main>
  );
}
