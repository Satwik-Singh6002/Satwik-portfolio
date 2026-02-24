import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { projects } from '../data/projects';
import TiltCard from './TiltCard';

export default function ProjectGallery() {
    const gridRef = useRef<HTMLDivElement>(null);

    // Filter projects logic (removed category filtering to show all)
    const filteredProjects = projects;

    // Entrance animation for project cards
    useEffect(() => {
        if (!gridRef.current) return;

        const cards = gridRef.current.children;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    gsap.fromTo(
                        cards,
                        {
                            opacity: 0,
                            y: 40,
                            scale: 0.95
                        },
                        {
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            duration: 0.6,
                            stagger: 0.1,
                            ease: 'power3.out',
                            clearProps: 'all'
                        }
                    );
                    observer.unobserve(gridRef.current!);
                }
            },
            { threshold: 0.1 }
        );

        observer.observe(gridRef.current);
        return () => observer.disconnect();
    }, [filteredProjects]);

    return (
        <div className="space-y-12">
            <div
                ref={gridRef}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            >
                {filteredProjects.map((project, index) => {
                    const projectTheme = project.color || 'sky';
                    const number = index + 1;

                    return (
                        <TiltCard key={project.id} intensity={10} glareEnabled={true}>
                            <div
                                onClick={() => project.demo && window.open(project.demo, '_blank')}
                                className="group h-full card overflow-hidden flex flex-col relative cursor-pointer"
                                role="button"
                                tabIndex={0}
                                aria-label={`View project details for ${project.title}`}
                            >
                                {/* Decorative themed glow */}
                                <div className={`absolute -top-20 -right-20 w-40 h-40 rounded-full blur-[80px] opacity-0 group-hover:opacity-30 transition-opacity duration-700 bg-${projectTheme}-500`} />

                                {/* Project Header Area (Image placeholder/Abstract background) */}
                                <div className="relative h-48 sm:h-52 md:h-56 bg-slate-900 overflow-hidden">
                                    {/* Project Number Indicator */}
                                    <div className="absolute top-4 right-6 text-6xl font-black text-white/[0.04] group-hover:text-white/[0.08] transition-colors italic select-none">
                                        0{number}
                                    </div>

                                    {/* Abstract background pattern */}
                                    <div className="absolute inset-0 opacity-20 pointer-events-none">
                                        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                                        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)', backgroundSize: '24px 24px' }} />
                                    </div>

                                    {/* Project Content Previews (Icons/Tech Labels) */}
                                    <div className="absolute inset-0 flex items-center justify-center p-6 transition-transform duration-700 group-hover:scale-110">
                                        <div className={`text-6xl sm:text-7xl opacity-30 group-hover:opacity-60 transition-all duration-500 filter blur-[1px] group-hover:blur-0`}>
                                            {project.tags.includes('react') ? '⚛️' :
                                                project.tags.includes('three.js') ? '🎮' :
                                                    project.tags.includes('ai') ? '🤖' : '💻'}
                                        </div>
                                    </div>

                                    {/* Hover Overlay with functional buttons */}
                                    <div className="absolute inset-0 bg-slate-950/80 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center backdrop-blur-md z-10 translate-y-4 group-hover:translate-y-0">
                                        <div className="flex flex-col gap-3 w-40 sm:w-48">
                                            {project.demo && (
                                                <a
                                                    href={project.demo}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    onClick={(e) => e.stopPropagation()}
                                                    className={`px-5 py-2.5 rounded-xl text-white font-bold text-center text-sm transition-all hover:scale-105 shadow-xl bg-gradient-to-r from-${projectTheme}-500 to-${projectTheme}-600 active:scale-95 flex items-center justify-center gap-2`}
                                                >
                                                    <span>Live Demo</span>
                                                    <span>🚀</span>
                                                </a>
                                            )}
                                            {project.repo && (
                                                <a
                                                    href={project.repo}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    onClick={(e) => e.stopPropagation()}
                                                    className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold text-center text-sm transition-all border border-white/10 active:scale-95 flex items-center justify-center gap-2"
                                                >
                                                    <span>View Code</span>
                                                    <span>📂</span>
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Project Details Content */}
                                <div className="p-5 sm:p-6 flex flex-col flex-grow relative z-10">
                                    <div className="flex justify-between items-start mb-2 sm:mb-3">
                                        <h3 className={`text-xl sm:text-2xl font-bold bg-gradient-to-r from-${projectTheme}-400 to-${projectTheme}-600 bg-clip-text text-transparent group-hover:from-white group-hover:to-white transition-all duration-500`}>
                                            {project.title}
                                        </h3>
                                    </div>

                                    <p className="text-sm sm:text-base text-slate-400 mb-4 sm:mb-5 line-clamp-3 leading-relaxed">
                                        {project.description}
                                    </p>

                                    {/* Technical Stack Tags */}
                                    <div className="mt-auto flex flex-wrap gap-2">
                                        {project.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-xs font-bold uppercase tracking-widest rounded bg-slate-800/50 text-slate-400 border border-white/5 group-hover:border-white/20 transition-colors"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </TiltCard>
                    );
                })}
            </div>
        </div>
    );
}
