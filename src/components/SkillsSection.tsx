import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TiltCard from './TiltCard';

gsap.registerPlugin(ScrollTrigger);

const coreSkills = [
    { name: 'Chess', level: 90, icon: '♟️', desc: 'Strategic thinking, pattern recognition & focused problem solving.' },
    { name: 'Front-End Development', level: 85, icon: '💻', desc: 'Crafting responsive, performant, and accessible user interfaces.' },
    { name: 'Mathematics', level: 88, icon: '📐', desc: 'Strong analytical foundation and logical reasoning capabilities.' }
];

const techStack = [
    { name: 'HTML5', icon: '/tech/html.svg' },
    { name: 'CSS3', icon: '/tech/css.svg' },
    { name: 'JavaScript', icon: '/tech/js.svg' },
    { name: 'React', icon: '/tech/react.svg' },
    { name: 'Python', icon: '/tech/python.svg' },
    { name: 'GSAP', icon: '/tech/gsap.svg' },
    { name: 'Tailwind', icon: '/tech/tailwind.svg' },
    { name: 'Git', icon: '/tech/git.svg' }
];

export default function SkillsSection() {
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!sectionRef.current) return;

        const skillBars = sectionRef.current.querySelectorAll('.skill-bar-inner');

        skillBars.forEach((bar) => {
            const level = (bar as HTMLElement).dataset.level;

            ScrollTrigger.create({
                trigger: bar,
                start: 'top 95%',
                onEnter: () => {
                    gsap.to(bar, {
                        width: `${level}%`,
                        duration: 1.5,
                        ease: 'power3.out'
                    });
                }
            });
        });
    }, []);

    return (
        <div ref={sectionRef}>
            {/* Core Strengths */}
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-8 sm:mb-10 text-center flex items-center justify-center gap-3">
                <span className="text-sky-400">⚡</span>
                Core Strengths
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-16 sm:mb-20">
                {coreSkills.map((skill, index) => (
                    <TiltCard key={index} intensity={10}>
                        <div className="h-full card p-6 sm:p-8 flex flex-col items-center text-center group">
                            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-slate-800 flex items-center justify-center text-4xl mb-6 group-hover:scale-110 transition-transform duration-500 ring-1 ring-white/10 group-hover:ring-sky-500/30">
                                {skill.icon}
                            </div>
                            <h4 className="text-xl font-bold text-white mb-3 group-hover:text-sky-400 transition-colors">
                                {skill.name}
                            </h4>
                            <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-6">
                                {skill.desc}
                            </p>
                            <div className="w-full mt-auto">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Proficiency</span>
                                    <span className="text-xs font-bold text-sky-400">{skill.level}%</span>
                                </div>
                                <div className="h-2 bg-slate-800 rounded-full overflow-hidden p-0.5 ring-1 ring-white/5">
                                    <div
                                        className="skill-bar-inner h-full bg-gradient-to-r from-sky-500 via-purple-500 to-cyan-500 rounded-full relative"
                                        data-level={skill.level}
                                        style={{ width: '0%' }}
                                    >
                                        <div className="absolute inset-0 bg-white/20 animate-shimmer" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </TiltCard>
                ))}
            </div>

            {/* Technical Stack */}
            <div className="relative py-12 px-6 sm:px-12 rounded-3xl glass overflow-hidden border border-white/5">
                <div className="absolute inset-0 bg-gradient-to-r from-sky-500/5 via-transparent to-purple-500/5" />

                <h3 className="text-xl font-bold text-white/50 uppercase tracking-[0.2em] mb-12 text-center relative z-10">
                    Technical Stack
                </h3>

                <div className="flex flex-wrap justify-center gap-6 sm:gap-10 md:gap-16 relative z-10">
                    {techStack.map((tech, index) => (
                        <div
                            key={index}
                            className="group flex flex-col items-center gap-3 transition-transform duration-300 hover:-translate-y-2"
                        >
                            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-slate-900 border border-white/5 p-3 sm:p-4 group-hover:border-sky-500/30 group-hover:shadow-[0_0_20px_rgba(14,165,233,0.1)] transition-all flex items-center justify-center">
                                {/* Use text/emoji placeholders if actual icons are missing, or a themed div */}
                                <span className="text-2xl sm:text-3xl filter grayscale group-hover:grayscale-0 transition-all">
                                    {tech.name === 'HTML5' ? '📄' :
                                        tech.name === 'CSS3' ? '🎨' :
                                            tech.name === 'JavaScript' ? '⚡' :
                                                tech.name === 'React' ? '⚛️' :
                                                    tech.name === 'Python' ? '🐍' :
                                                        tech.name === 'GSAP' ? '🎞️' :
                                                            tech.name === 'Tailwind' ? '🌊' : '📦'}
                                </span>
                            </div>
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest group-hover:text-white transition-colors">
                                {tech.name}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}