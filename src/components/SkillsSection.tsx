import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Database, Palette, Layout } from 'lucide-react';
import TiltCard from './TiltCard';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
    {
        id: 'frontend',
        title: 'Frontend Mastery',
        icon: <Layout className="w-6 h-6 text-sky-400" />,
        skills: [
            { name: 'React', level: 90, color: 'sky' },
            { name: 'TypeScript', level: 85, color: 'blue' },
            { name: 'Tailwind CSS', level: 95, color: 'cyan' },
            { name: 'Next.js', level: 80, color: 'slate' }
        ]
    },
    {
        id: 'backend',
        title: 'Backend & Logic',
        icon: <Database className="w-6 h-6 text-purple-400" />,
        skills: [
            { name: 'Python', level: 85, color: 'purple' },
            { name: 'Node.js', level: 75, color: 'emerald' },
            { name: 'PostgreSQL', level: 70, color: 'indigo' },
            { name: 'REST APIs', level: 88, color: 'rose' }
        ]
    },
    {
        id: 'tools',
        title: 'Tools & Creative',
        icon: <Palette className="w-6 h-6 text-amber-400" />,
        skills: [
            { name: 'GSAP / R3F', level: 82, color: 'amber' },
            { name: 'Git / GitHub', level: 90, color: 'orange' },
            { name: 'Figma', level: 75, color: 'pink' },
            { name: 'Docker', level: 65, color: 'blue' }
        ]
    }
];

const specializedSkills = [
    { name: 'Strategic Chess', icon: '♟️', desc: 'Advanced pattern recognition and tactical decision-making.', color: 'sky' },
    { name: 'UI/UX Design', icon: '🎨', desc: 'Crafting pixel-perfect, accessible, and high-conversion interfaces.', color: 'purple' },
    { name: 'Problem Solving', icon: '🧠', desc: 'Analyzing complex architectures and debuging with precision.', color: 'emerald' }
];

export default function SkillsSection() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const skillBars = containerRef.current.querySelectorAll('.skill-progress');
        const cards = containerRef.current.querySelectorAll('.skill-category-card');

        // Animate Cards
        gsap.fromTo(cards,
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.2,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 80%'
                }
            }
        );

        // Animate Bars
        skillBars.forEach((bar) => {
            const level = (bar as HTMLElement).dataset.level;
            gsap.fromTo(bar,
                { width: '0%', opacity: 0 },
                {
                    width: `${level}%`,
                    opacity: 1,
                    duration: 1.5,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: bar,
                        start: 'top 90%'
                    }
                }
            );
        });
    }, []);

    return (
        <div ref={containerRef} className="space-y-24">
            {/* 1. Specialized High-Level Skills (Visual Grid) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {specializedSkills.map((skill, idx) => (
                    <TiltCard key={idx} intensity={12} glareEnabled>
                        <div className="card group p-8 flex flex-col items-center text-center relative overflow-hidden h-full">
                            {/* Animated Background Pulse */}
                            <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full blur-[80px] opacity-10 group-hover:opacity-30 transition-opacity bg-${skill.color}-500`} />

                            <div className="w-20 h-20 rounded-3xl bg-slate-950 flex items-center justify-center text-5xl mb-8 group-hover:scale-110 transition-transform duration-500 ring-1 ring-white/5 shadow-2xl group-hover:ring-sky-500/30">
                                {skill.icon}
                            </div>

                            <h4 className="text-2xl font-bold text-white mb-4 group-hover:gradient-text transition-all">
                                {skill.name}
                            </h4>

                            <p className="text-slate-400 text-sm leading-relaxed">
                                {skill.desc}
                            </p>
                        </div>
                    </TiltCard>
                ))}
            </div>

            {/* 2. Categorized Skill Mastery */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {skillCategories.map((cat) => (
                    <div key={cat.id} className="skill-category-card space-y-8 bg-slate-900/40 p-8 rounded-[2.5rem] border border-white/5 hover:border-white/10 transition-all group">
                        <div className="flex items-center gap-4 mb-2">
                            <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                                {cat.icon}
                            </div>
                            <h4 className="text-xl font-bold text-white tracking-tight">{cat.title}</h4>
                        </div>

                        <div className="space-y-6">
                            {cat.skills.map((skill) => (
                                <div key={skill.name} className="space-y-2">
                                    <div className="flex justify-between items-end">
                                        <span className="text-sm font-medium text-slate-300">{skill.name}</span>
                                        <span className="text-xs font-bold text-sky-400/80">{skill.level}%</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden p-[1px]">
                                        <div
                                            className={`skill-progress h-full rounded-full bg-gradient-to-r from-sky-400 to-purple-500 relative`}
                                            data-level={skill.level}
                                        >
                                            <div className="absolute inset-0 bg-white/20 animate-shimmer" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* 3. Tech Badge Cloud (Simplified & Premium) */}
            <div className="relative py-16 px-8 rounded-[3rem] overflow-hidden border border-white/5 bg-[#0a0a1a]">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(14,165,233,0.05),transparent)] pointer-events-none" />

                <h5 className="text-sm font-black text-slate-600 uppercase tracking-[0.5em] text-center mb-12">
                    Industry Standard Stack
                </h5>

                <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
                    {['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'Three.js', 'Framer Motion', 'Tailwind', 'Git', 'Docker', 'PostgreSQL', 'Figma'].map((tech) => (
                        <div
                            key={tech}
                            className="px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-slate-400 text-sm font-bold hover:scale-110 hover:bg-white/10 hover:text-white hover:border-sky-500/30 transition-all cursor-default select-none shadow-xl"
                        >
                            {tech}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}