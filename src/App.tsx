import { useEffect, useState } from 'react';
import DotNavbar from './components/DotNavbar';
// import PortfolioHero from './components/ui/portfolio-hero';
import TubesDemo from './components/TubesDemo';

import ProjectGallery from './components/ProjectGallery';
import AboutTimeline from './components/AboutTimeline';
import SkillsSection from './components/SkillsSection';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import FloatingBackground from './components/FloatingBackground';

import AnimatedSection from './components/AnimatedSection';

// Stats counter animation hook
// Stats counter animation hook (removed as new hero has integrated stats)


export default function App() {
  // Theme state with localStorage persistence
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('theme') as 'light' | 'dark') || 'dark';
    }
    return 'dark';
  });

  // Apply theme class to document
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <div className="min-h-screen antialiased text-white">
      {/* Floating Background Shapes */}
      <FloatingBackground />

      {/* Navigation */}
      <DotNavbar theme={theme} setTheme={setTheme} />

      <main>
        {/* Hero Section */}
        <section id="hero" aria-label="Hero">
          {/* <PortfolioHero /> */}
          <TubesDemo />

        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 px-4">
          <div className="max-w-[var(--max-width)] mx-auto">
            <AnimatedSection animation="fadeUp">
              <div className="text-center mb-16">
                <h2 className="section-heading mb-4">Featured Projects</h2>
                <p className="text-slate-400 max-w-2xl mx-auto">
                  A collection of projects showcasing my skills in web development,
                  3D graphics, and creative problem-solving.
                </p>
              </div>
            </AnimatedSection>
            <ProjectGallery />
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 px-4 relative">
          {/* Background decoration */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent pointer-events-none" />

          <div className="max-w-[var(--max-width)] mx-auto relative">
            <AnimatedSection animation="fadeUp">
              <div className="text-center mb-16">
                <h2 className="section-heading mb-4">About Me</h2>
                <p className="text-slate-400 max-w-2xl mx-auto">
                  The person behind the code - my journey, education, and what drives me.
                </p>
              </div>
            </AnimatedSection>
            <AboutTimeline />
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24 px-4">
          <div className="max-w-[var(--max-width)] mx-auto">
            <AnimatedSection animation="fadeUp">
              <div className="text-center mb-16">
                <h2 className="section-heading mb-4">Skills & Expertise</h2>
                <p className="text-slate-400 max-w-2xl mx-auto">
                  A blend of technical proficiency and creative thinking that I bring to every project.
                </p>
              </div>
            </AnimatedSection>
            <SkillsSection />
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 px-4 relative">
          {/* Background decoration */}
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-sky-900/10 to-transparent pointer-events-none" />

          <div className="max-w-[var(--max-width)] mx-auto relative">
            <AnimatedSection animation="fadeUp">
              <div className="text-center mb-16">
                <h2 className="section-heading mb-4">Get In Touch</h2>
                <p className="text-slate-400 max-w-2xl mx-auto">
                  Have a project in mind or want to collaborate? I'd love to hear from you!
                </p>
              </div>
            </AnimatedSection>
            <ContactForm />
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
