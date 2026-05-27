import { useEffect, useState, lazy, Suspense } from 'react';
import DotNavbar from './components/DotNavbar';
import TubesDemo from './components/TubesDemo';
import AnimatedSection from './components/AnimatedSection';
import { Spinner } from '@/components/ui/spinner-1';

// Lazy load below-fold sections for faster initial load
const ProjectGallery = lazy(() => import('./components/ProjectGallery'));
const AboutTimeline = lazy(() => import('./components/AboutTimeline'));
const SkillsSection = lazy(() => import('./components/SkillsSection'));
const ContactForm = lazy(() => import('./components/ContactForm'));
const Footer = lazy(() => import('./components/Footer'));
const FloatingBackground = lazy(() => import('./components/FloatingBackground'));


export default function App() {
  // Loading state for splash screen
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  // Theme state with localStorage persistence
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('theme') as 'light' | 'dark') || 'dark';
    }
    return 'dark';
  });

  // Handle loading state
  useEffect(() => {
    const handleLoad = () => {
      // Very small buffer for layout/animations to initialize
      setTimeout(() => {
        setIsLoading(false);
        setTimeout(() => setShowContent(true), 200);
      }, 200);
    };

    if (document.readyState === 'complete' || document.readyState === 'interactive') {
      handleLoad();
    } else {
      window.addEventListener('DOMContentLoaded', handleLoad);
      window.addEventListener('load', handleLoad);
    }

    // Safety timeout to ensure content is shown even if window load takes too long
    const safetyTimeout = setTimeout(() => {
      setIsLoading(false);
      setTimeout(() => setShowContent(true), 200);
    }, 1500);

    return () => {
      window.removeEventListener('DOMContentLoaded', handleLoad);
      window.removeEventListener('load', handleLoad);
      clearTimeout(safetyTimeout);
    };
  }, []);

  // Applied theme and scroll progress
  const [scrollProgress, setScrollProgress] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        setScrollProgress((window.scrollY / scrollHeight) * 100);
      }
    };

    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollProgress);
  }, []);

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
    <>
      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-1 z-[110] bg-gradient-to-r from-sky-400 via-purple-500 to-cyan-400 transition-all duration-200"
        style={{ width: `${scrollProgress}%` }}
      />
      <div
        className={`fixed inset-0 z-[100] flex items-center justify-center bg-slate-50 dark:bg-slate-950 transition-opacity duration-700 ${isLoading ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
      >
        <Spinner size={50} />
      </div>

      {/* Main Content */}
      <div className={`min-h-screen antialiased text-white transition-opacity duration-1000 ${showContent ? "opacity-100" : "opacity-0"
        }`}>
        {(showContent && !prefersReducedMotion) && (
          <Suspense fallback={null}>
            <FloatingBackground />
          </Suspense>
        )}

        {/* Navigation */}
        <DotNavbar theme={theme} setTheme={setTheme} />

        <main>
          {/* Hero Section */}
          <section id="hero" aria-label="Hero" className="relative z-[1] min-h-screen" style={{ minHeight: '100svh' }}>
            <TubesDemo />
          </section>

          {/* Projects Section */}
          <section id="projects" aria-label="Projects" className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden scroll-mt-8">
            {/* Background Text Decoration */}
            <div className="absolute top-10 left-1/2 -translate-x-1/2 text-[10rem] font-bold text-white/[0.02] select-none pointer-events-none whitespace-nowrap hidden lg:block">
              PORTFOLIO
            </div>

            <div className="max-w-[var(--max-width)] mx-auto relative z-10">
              <AnimatedSection animation="fadeUp">
                <div className="text-center mb-12 sm:mb-16 md:mb-20">
                  <div className="inline-block px-4 py-1.5 mb-4 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-bold uppercase tracking-widest">
                    My Work
                  </div>
                  <h2 className="section-heading mb-4 text-4xl sm:text-5xl md:text-6xl">Featured Projects</h2>
                  <div className="w-20 h-1.5 bg-gradient-to-r from-sky-500 to-purple-500 mx-auto rounded-full mb-6" />
                  <p className="text-slate-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto px-4 leading-relaxed">
                    A collection of high-impact projects where code meets creativity.
                    From 3D visualizations to AI-powered solutions.
                  </p>
                </div>
              </AnimatedSection>
              <Suspense fallback={<div className="min-h-[400px]" />}>
                <ProjectGallery />
              </Suspense>
            </div>
          </section>

          {/* About Section */}
          <section id="about" aria-label="About" className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 relative scroll-mt-8">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent pointer-events-none" />

            <div className="max-w-[var(--max-width)] mx-auto relative">
              <AnimatedSection animation="fadeUp">
                <div className="inline-block px-4 py-1.5 mb-4 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-bold uppercase tracking-widest">
                  The Story
                </div>
                <h2 className="section-heading mb-4 text-4xl sm:text-5xl">Digital Craftsman</h2>
                <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full mb-6" />
                <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto px-4 leading-relaxed">
                  A look into my journey, my core philosophy, and the path that led me to computer science.
                </p>
              </AnimatedSection>
              <Suspense fallback={<div className="min-h-[400px]" />}>
                <AboutTimeline />
              </Suspense>
            </div>
          </section>

          {/* Skills Section */}
          <section id="skills" aria-label="Skills" className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 scroll-mt-8">
            <div className="max-w-[var(--max-width)] mx-auto">
              <AnimatedSection animation="fadeUp">
                <div className="inline-block px-4 py-1.5 mb-4 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-widest">
                  Mastery
                </div>
                <h2 className="section-heading mb-4 text-4xl sm:text-5xl">Skills & Tech</h2>
                <div className="w-16 h-1 bg-gradient-to-r from-emerald-500 to-sky-500 mx-auto rounded-full mb-6" />
                <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto px-4 leading-relaxed">
                  A blend of technical proficiency and creative thinking that I bring to every project.
                </p>
              </AnimatedSection>
              <Suspense fallback={<div className="min-h-[400px]" />}>
                <SkillsSection />
              </Suspense>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" aria-label="Contact" className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 relative scroll-mt-8">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-t from-transparent via-sky-900/10 to-transparent pointer-events-none" />

            <div className="max-w-[var(--max-width)] mx-auto relative">
              <AnimatedSection animation="fadeUp">
                <div className="inline-block px-4 py-1.5 mb-4 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-bold uppercase tracking-widest text-center">
                  Call to Action
                </div>
                <h2 className="section-heading mb-4 text-4xl sm:text-5xl">Initiate Connection</h2>
                <div className="w-16 h-1 bg-gradient-to-r from-sky-500 to-purple-500 mx-auto rounded-full mb-6" />
                <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto px-4 leading-relaxed">
                  Have a vision you want to bring to life? Let's discuss your project and see how we can collaborate.
                </p>
              </AnimatedSection>
              <Suspense fallback={<div className="min-h-[400px]" />}>
                <ContactForm />
              </Suspense>
            </div>
          </section>
        </main>

        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </>
  );
}
