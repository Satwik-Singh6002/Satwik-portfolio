import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects } from '../data/projects';
import TiltCard from './TiltCard';
import { Github, Code2, Rocket, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function ProjectGallery() {
    const gridRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!gridRef.current) return;

        const cards = gridRef.current.querySelectorAll('.project-card');

        gsap.fromTo(cards,
            { opacity: 0, scale: 0.9, y: 50 },
            {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: "back.out(1.2)",
                scrollTrigger: {
                    trigger: gridRef.current,
                    start: 'top 85%',
                }
            }
        );
    }, []);

    return (
        <div className="space-y-12">
            <div
                ref={gridRef}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 lg:gap-12"
            >
                {projects.map((project, index) => {
                    const projectTheme = project.color || 'sky';
                    const number = index + 1;

                    return (
                        <div key={project.id} className="project-card group">
                            <TiltCard intensity={8} glareEnabled={true}>
                                <div className="relative h-[450px] sm:h-[500px] rounded-[2.5rem] overflow-hidden bg-slate-950 border border-white/5 group-hover:border-white/20 transition-all duration-500 shadow-2xl">

                                    {/* Project Image / Visual Area */}
                                    <div className="absolute inset-0 z-0">
                                        {project.image ? (
                                            <div className="relative w-full h-full">
                                                <img
                                                    src={project.image}
                                                    alt={project.title}
                                                    loading="lazy"
                                                    decoding="async"
                                                    className="w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-110 transition-all duration-1000 grayscale group-hover:grayscale-0"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                                            </div>
                                        ) : (
                                            <div className="w-full h-full bg-slate-900 flex items-center justify-center">
                                                <Code2 className="w-32 h-32 text-white/5" />
                                            </div>
                                        )}
                                    </div>

                                    {/* Floating Stats / Tags */}
                                    <div className="absolute top-8 left-8 z-20 flex flex-col gap-3">
                                        <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 text-white font-mono text-[10px] tracking-widest uppercase">
                                            <span className={`w-2 h-2 rounded-full bg-${projectTheme}-500 animate-pulse`} />
                                            Project 0{number}
                                        </div>
                                    </div>

                                    {/* Bottom Content Area */}
                                    <div className="absolute inset-x-0 bottom-0 p-8 sm:p-10 z-20 space-y-6">
                                        <div className="space-y-3">
                                            <h3 className="text-3xl sm:text-4xl font-black text-white leading-tight group-hover:text-glow transition-all duration-500">
                                                {project.title}
                                            </h3>
                                            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-lg">
                                                {project.description}
                                            </p>
                                        </div>

                                        {/* Tech Stack Row */}
                                        <div className="flex flex-wrap gap-2">
                                            {project.tags.map(tag => (
                                                <span key={tag} className="px-3 py-1 rounded-xl bg-white/5 border border-white/10 text-[10px] font-bold text-slate-400 uppercase tracking-widest group-hover:border-white/20 transition-colors">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="flex items-center gap-4 pt-4">
                                            {project.demo && (
                                                <a
                                                    href={project.demo}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className={`flex items-center gap-3 px-6 py-3 rounded-2xl bg-${projectTheme}-500 hover:bg-${projectTheme}-400 text-white font-black uppercase text-xs tracking-widest transition-all hover:scale-105 active:scale-95 shadow-xl shadow-${projectTheme}-500/20 group/btn`}
                                                >
                                                    <Rocket className="w-4 h-4" />
                                                    View Live
                                                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                                                </a>
                                            )}
                                            {project.repo && (
                                                <a
                                                    href={project.repo}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-black uppercase text-xs tracking-widest transition-all hover:scale-105 active:scale-95 shadow-xl"
                                                >
                                                    <Github className="w-4 h-4" />
                                                    Codebase
                                                </a>
                                            )}
                                        </div>
                                    </div>

                                    {/* Corner Decorative Element */}
                                    <div className={`absolute top-0 right-0 p-12 text-${projectTheme}-400/20 group-hover:text-${projectTheme}-400/40 transition-colors duration-500`}>
                                        <Code2 className="w-24 h-24 rotate-12 transform-gpu" />
                                    </div>

                                </div>
                            </TiltCard>
                        </div>
                    );
                })}
            </div>

            {/* View More Github Link */}
            <div className="flex justify-center pt-8">
                <a
                    href="https://github.com/Satwik-Singh6002"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 px-10 py-5 rounded-[2rem] bg-slate-900 border border-white/5 hover:border-sky-500/30 text-white font-black uppercase text-sm tracking-[0.3em] transition-all hover:scale-105 group"
                >
                    <Github className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                    Archive of Work
                    <span className="text-sky-500">→</span>
                </a>
            </div>
        </div>
    );
}
