import { useMemo, useState, useRef, useEffect } from 'react';
import { projects } from '../data/projects';
import clsx from 'clsx';
import TiltCard from './TiltCard';
import { gsap } from 'gsap';

export default function ProjectGallery() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [hasAnimated, setHasAnimated] = useState(false);

    const allTags = useMemo(() => {
        const tagSet = new Set<string>();
        projects.forEach(project => project.tags.forEach(tag => tagSet.add(tag)));
        return Array.from(tagSet).sort();
    }, []);

    const [selectedTag, setSelectedTag] = useState<string | null>(null);

    const filteredProjects = selectedTag
        ? projects.filter(project => project.tags.includes(selectedTag))
        : projects;

    // Animate cards on scroll into view
    useEffect(() => {
        const container = containerRef.current;
        if (!container || hasAnimated) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setHasAnimated(true);
                    const cards = container.querySelectorAll('.project-card');
                    gsap.fromTo(
                        cards,
                        {
                            opacity: 0,
                            y: 60,
                            scale: 0.9,
                            rotateX: 15
                        },
                        {
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            rotateX: 0,
                            duration: 0.8,
                            stagger: 0.1,
                            ease: 'power3.out'
                        }
                    );
                }
            },
            { threshold: 0.1 }
        );

        // Set initial state for cards
        const cards = container.querySelectorAll('.project-card');
        gsap.set(cards, { opacity: 0, y: 60, scale: 0.9, rotateX: 15 });

        observer.observe(container);
        return () => observer.disconnect();
    }, [hasAnimated, filteredProjects]);

    // Re-animate when filter changes
    useEffect(() => {
        if (!containerRef.current) return;

        const cards = containerRef.current.querySelectorAll('.project-card');
        gsap.fromTo(
            cards,
            {
                opacity: 0,
                y: 30,
                scale: 0.95
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.5,
                stagger: 0.08,
                ease: 'power2.out'
            }
        );
    }, [selectedTag]);

    return (
        <div>
            {/* Filter Tags */}
            <div className="flex flex-wrap gap-2 sm:gap-3 mb-6 sm:mb-8 justify-center px-2">
                <button
                    onClick={() => setSelectedTag(null)}
                    className={clsx(
                        'px-3 py-1.5 sm:px-4 sm:py-2 rounded-full font-medium text-xs sm:text-sm transition-all duration-300 hover:scale-105',
                        !selectedTag
                            ? 'bg-gradient-to-r from-sky-500 to-purple-600 text-white shadow-lg shadow-sky-500/25'
                            : 'glass text-slate-300 hover:text-white hover:bg-white/10'
                    )}
                    aria-pressed={!selectedTag}
                >
                    All Projects
                </button>
                {allTags.map((tag) => (
                    <button
                        key={tag}
                        onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                        className={clsx(
                            'px-3 py-1.5 sm:px-4 sm:py-2 rounded-full font-medium text-xs sm:text-sm capitalize transition-all duration-300 hover:scale-105',
                            selectedTag === tag
                                ? 'bg-gradient-to-r from-sky-500 to-purple-600 text-white shadow-lg shadow-sky-500/25'
                                : 'glass text-slate-300 hover:text-white hover:bg-white/10'
                        )}
                        aria-pressed={selectedTag === tag}
                    >
                        {tag}
                    </button>
                ))}
            </div>

            {/* Projects Grid */}
            <div ref={containerRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
                {filteredProjects.map((project) => (
                    <TiltCard
                        key={project.id}
                        className="project-card"
                        intensity={12}
                        glareEnabled={true}
                        scale={1.03}
                    >
                        <article className="card group cursor-pointer h-full">
                            {/* Project Image Placeholder */}
                            <div className="relative h-32 sm:h-36 md:h-40 mb-3 sm:mb-4 rounded-lg sm:rounded-xl overflow-hidden bg-gradient-to-br from-sky-500/20 via-purple-500/20 to-cyan-500/20">
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-4xl opacity-50 group-hover:scale-125 transition-transform duration-500">
                                        {project.tags.includes('three.js') || project.tags.includes('r3f') ? '🎮' :
                                            project.tags.includes('ai') ? '🤖' :
                                                project.tags.includes('react') ? '⚛️' : '💼'}
                                    </span>
                                </div>

                                {/* Animated gradient overlay */}
                                <div className="absolute inset-0 bg-gradient-to-r from-sky-500/10 via-purple-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                    style={{
                                        backgroundSize: '200% 200%',
                                        animation: 'gradient 3s ease infinite'
                                    }}
                                />

                                {/* Overlay on hover */}
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-4">
                                    <div className="flex gap-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                        {project.demo && (
                                            <a
                                                href={project.demo}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="px-3 py-1.5 bg-sky-500 text-white text-sm rounded-lg hover:bg-sky-400 transition-all duration-300 hover:scale-105 shadow-lg shadow-sky-500/25"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                Live Demo
                                            </a>
                                        )}
                                        {project.repo && (
                                            <a
                                                href={project.repo}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="px-3 py-1.5 bg-white/10 text-white text-sm rounded-lg hover:bg-white/20 transition-all duration-300 hover:scale-105"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                Code
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Project Info */}
                            <h3 className="font-semibold text-base sm:text-lg text-white mb-1.5 sm:mb-2 group-hover:text-sky-400 transition-colors duration-300">
                                {project.title}
                            </h3>
                            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4">
                                {project.description}
                            </p>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 mt-auto">
                                {project.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-2.5 py-1 text-xs font-medium rounded-full bg-white/5 text-slate-400 border border-white/10 hover:bg-sky-500/20 hover:text-sky-300 hover:border-sky-500/30 transition-all duration-300"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </article>
                    </TiltCard>
                ))}
            </div>

            {/* Empty State */}
            {filteredProjects.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-slate-400 text-lg">No projects found with this filter.</p>
                    <button
                        onClick={() => setSelectedTag(null)}
                        className="mt-4 text-sky-400 hover:text-sky-300 transition-colors"
                    >
                        Clear filter
                    </button>
                </div>
            )}
        </div>
    );
}
