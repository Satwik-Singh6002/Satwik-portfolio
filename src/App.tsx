import { useEffect, useState, useRef } from 'react';
import Navbar from './components/Navbar';
import ThreeDHero from './components/ThreeDHero';
import ProjectGallery from './components/ProjectGallery';
import AboutTimeline from './components/AboutTimeline';
import SkillsSection from './components/SkillsSection';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import FloatingBackground from './components/FloatingBackground';

import AnimatedSection from './components/AnimatedSection';
import TypingText from './components/TypingText';

// Stats counter animation hook
function useCountUp(target: number, duration: number = 2000) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [isVisible, target, duration]);

  return { count, ref };
}

// Stats component
function StatsSection() {
  const stats = [
    { label: 'Projects', value: 50, suffix: '+' },
    { label: 'Certifications', value: 4, suffix: '' },
    { label: 'Chess Games', value: 100, suffix: '+' }
  ];

  return (
    <div className="grid grid-cols-3 gap-6 max-w-xl">
      {stats.map((stat) => {
        const { count, ref } = useCountUp(stat.value);
        return (
          <div key={stat.label} ref={ref} className="text-center group">
            <div className="font-display text-4xl md:text-5xl font-bold gradient-text group-hover:scale-110 transition-transform duration-300">
              {count}{stat.suffix}
            </div>
            <div className="text-slate-400 text-sm uppercase tracking-wider mt-1">
              {stat.label}
            </div>
          </div>
        );
      })}
    </div>
  );
}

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

  // Roles for typing animation
  const roles = [
    'Full-Stack Developer',
    'React Enthusiast',
    '3D Web Designer',
    'Chess Player ♟️',
    'Problem Solver'
  ];

  return (
    <div className="min-h-screen antialiased text-white">
      {/* Floating Background Shapes */}
      <FloatingBackground />

      {/* Navigation */}
      <Navbar theme={theme} setTheme={setTheme} />

      <main>
        {/* Hero Section */}
        <section id="hero" aria-label="Hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* 3D Background */}
          <ThreeDHero />

          {/* Hero Content */}
          <div className="relative z-10 max-w-[var(--max-width)] mx-auto px-4 text-center">
            <div className="space-y-6">

              {/* Animated Badge */}
              <AnimatedSection animation="fadeUp" delay={0.4}>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass animate-float">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-sm text-slate-300">Available for opportunities</span>
                </div>
              </AnimatedSection>

              {/* Main Title */}
              <AnimatedSection animation="fadeUp" delay={0.6}>
                <h1 className="space-y-2">
                  <span className="block font-display text-5xl md:text-7xl font-bold text-white text-glow">
                    SATWIK SINGH
                  </span>
                  <span className="block font-display text-2xl md:text-4xl font-semibold gradient-text gradient-animate bg-[length:200%_200%] h-12 md:h-14">
                    <TypingText
                      texts={roles}
                      typingSpeed={80}
                      deletingSpeed={40}
                      pauseDuration={2500}
                    />
                  </span>
                </h1>
              </AnimatedSection>

              {/* Subtitle */}
              <AnimatedSection animation="fadeUp" delay={0.8}>
                <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                  Crafting digital experiences with code, creativity & 3D magic.
                  Building responsive, interactive web applications that leave a lasting impression.
                </p>
              </AnimatedSection>

              {/* CTA Buttons */}
              <AnimatedSection animation="fadeUp" delay={1}>
                <div className="flex flex-wrap justify-center gap-4 pt-4">
                  <a href="#projects" className="btn-primary magnetic-btn group">
                    <span className="flex items-center gap-2">
                      View Projects
                      <svg className="w-4 h-4 group-hover:translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </a>
                  <a href="#contact" className="btn-outline magnetic-btn group">
                    <span className="flex items-center gap-2">
                      Contact Me
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </span>
                  </a>
                </div>
              </AnimatedSection>

              {/* Stats */}
              <AnimatedSection animation="fadeUp" delay={1.2}>
                <div className="pt-12 flex justify-center">
                  <StatsSection />
                </div>
              </AnimatedSection>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 animate-bounce-slow">
            <div className="w-0.5 h-16 bg-gradient-to-b from-sky-500 to-transparent" />
            <span className="text-xs uppercase tracking-widest">Scroll</span>
          </div>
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
