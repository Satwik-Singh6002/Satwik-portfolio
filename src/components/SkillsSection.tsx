import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import TiltCard from './TiltCard';

interface Skill {
    name: string;
    level: number;
    icon: string;
    color: string;
}

interface SkillCategory {
    title: string;
    skills: Skill[];
}

const skillCategories: SkillCategory[] = [
    {
        title: 'Frontend Development',
        skills: [
            { name: 'HTML5', level: 95, icon: '🌐', color: 'from-orange-500 to-red-500' },
            { name: 'CSS3', level: 90, icon: '🎨', color: 'from-blue-500 to-cyan-500' },
            { name: 'JavaScript', level: 85, icon: '⚡', color: 'from-yellow-400 to-amber-500' },
            { name: 'React', level: 80, icon: '⚛️', color: 'from-sky-400 to-blue-500' },
            { name: 'TypeScript', level: 75, icon: '📘', color: 'from-blue-600 to-indigo-600' },
        ]
    },
    {
        title: 'Backend & Tools',
        skills: [
            { name: 'Python', level: 80, icon: '🐍', color: 'from-green-500 to-emerald-500' },
            { name: 'Node.js', level: 70, icon: '🟢', color: 'from-lime-500 to-green-600' },
            { name: 'Git', level: 85, icon: '📦', color: 'from-orange-600 to-red-600' },
            { name: 'Three.js', level: 75, icon: '🎮', color: 'from-purple-500 to-pink-500' },
        ]
    }
];

const topSkills = [
    {
        title: 'Chess',
        description: 'Strategic thinking, problem-solving, and calculated decision-making honed through competitive chess.',
        icon: '♟️',
        level: 90,
        gradient: 'from-amber-500 to-orange-600'
    },
    {
        title: 'Front-End Development',
        description: 'Creating responsive, interactive, and visually appealing web interfaces with modern technologies.',
        icon: '💻',
        level: 85,
        gradient: 'from-sky-500 to-blue-600'
    },
    {
        title: 'Mathematics',
        description: 'Strong analytical and logical reasoning skills for solving complex problems and algorithms.',
        icon: '📐',
        level: 88,
        gradient: 'from-purple-500 to-pink-600'
    }
];

// Animated skill bar component
function SkillBar({ skill, delay = 0 }: { skill: Skill; delay?: number }) {
    const barRef = useRef<HTMLDivElement>(null);
    const percentRef = useRef<HTMLSpanElement>(null);
    const [hasAnimated, setHasAnimated] = useState(false);

    useEffect(() => {
        const bar = barRef.current;
        if (!bar || hasAnimated) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setHasAnimated(true);

                    // Animate the progress bar
                    gsap.fromTo(
                        bar,
                        { width: '0%' },
                        {
                            width: `${skill.level}%`,
                            duration: 1.5,
                            delay,
                            ease: 'power3.out'
                        }
                    );

                    // Animate the percentage counter
                    if (percentRef.current) {
                        const counter = { value: 0 };
                        gsap.to(counter, {
                            value: skill.level,
                            duration: 1.5,
                            delay,
                            ease: 'power3.out',
                            onUpdate: () => {
                                if (percentRef.current) {
                                    percentRef.current.textContent = `${Math.round(counter.value)}%`;
                                }
                            }
                        });
                    }
                }
            },
            { threshold: 0.5 }
        );

        observer.observe(bar.parentElement!);
        return () => observer.disconnect();
    }, [skill.level, delay, hasAnimated]);

    return (
        <div className="group">
            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                    <span className="text-xl group-hover:scale-125 transition-transform duration-300">{skill.icon}</span>
                    <span className="font-medium text-white group-hover:text-sky-400 transition-colors duration-300">{skill.name}</span>
                </div>
                <span ref={percentRef} className="text-sm text-slate-400">0%</span>
            </div>
            <div className="relative h-2 bg-white/10 rounded-full overflow-hidden">
                <div
                    ref={barRef}
                    className={`absolute inset-y-0 left-0 bg-gradient-to-r ${skill.color} rounded-full`}
                    style={{ width: '0%' }}
                />
                {/* Shimmer effect */}
                <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                        animation: 'shimmer 2s infinite'
                    }}
                />
            </div>
        </div>
    );
}

export default function SkillsSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [hasAnimated, setHasAnimated] = useState(false);

    useEffect(() => {
        const container = containerRef.current;
        if (!container || hasAnimated) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setHasAnimated(true);
                    const cards = container.querySelectorAll('.skill-card');
                    gsap.fromTo(
                        cards,
                        {
                            opacity: 0,
                            y: 40,
                            scale: 0.9
                        },
                        {
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            duration: 0.6,
                            stagger: 0.15,
                            ease: 'power3.out'
                        }
                    );
                }
            },
            { threshold: 0.1 }
        );

        const cards = container.querySelectorAll('.skill-card');
        gsap.set(cards, { opacity: 0, y: 40, scale: 0.9 });

        observer.observe(container);
        return () => observer.disconnect();
    }, [hasAnimated]);

    return (
        <div className="space-y-10 sm:space-y-12 md:space-y-16">
            {/* Top Skills Cards */}
            <div ref={containerRef}>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-6 sm:mb-8">Core Strengths</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
                    {topSkills.map((skill) => (
                        <TiltCard
                            key={skill.title}
                            className="skill-card"
                            intensity={10}
                            glareEnabled={true}
                        >
                            <div className="card group text-center h-full">
                                {/* Icon with 3D effect */}
                                <div className={`w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 mx-auto mb-3 sm:mb-4 rounded-xl sm:rounded-2xl bg-gradient-to-br ${skill.gradient} flex items-center justify-center text-3xl sm:text-4xl shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}
                                    style={{
                                        boxShadow: `0 20px 40px -10px rgba(0,0,0,0.3), 0 0 30px ${skill.gradient.includes('amber') ? 'rgba(245, 158, 11, 0.3)' : skill.gradient.includes('sky') ? 'rgba(14, 165, 233, 0.3)' : 'rgba(168, 85, 247, 0.3)'}`
                                    }}
                                >
                                    {skill.icon}
                                </div>

                                <h4 className="text-lg sm:text-xl font-bold text-white mb-1.5 sm:mb-2 group-hover:text-sky-400 transition-colors duration-300">
                                    {skill.title}
                                </h4>

                                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4">
                                    {skill.description}
                                </p>

                                {/* Animated Progress Bar */}
                                <div className="relative h-2 bg-white/10 rounded-full overflow-hidden">
                                    <div
                                        className={`absolute inset-y-0 left-0 bg-gradient-to-r ${skill.gradient} rounded-full transition-all duration-1000`}
                                        style={{
                                            width: `${skill.level}%`,
                                            animation: 'pulse-glow 2s ease-in-out infinite'
                                        }}
                                    />
                                </div>
                                <span className="text-xs text-slate-500 mt-1 block">{skill.level}%</span>
                            </div>
                        </TiltCard>
                    ))}
                </div>
            </div>

            {/* Technical Skills */}
            <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-6 sm:mb-8">Technical Stack</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7 md:gap-8">
                    {skillCategories.map((category, categoryIndex) => (
                        <TiltCard
                            key={category.title}
                            className="card"
                            intensity={8}
                            glareEnabled={true}
                        >
                            <h4 className="text-base sm:text-lg font-semibold text-sky-400 mb-4 sm:mb-6">{category.title}</h4>
                            <div className="space-y-4 sm:space-y-5">
                                {category.skills.map((skill, skillIndex) => (
                                    <SkillBar
                                        key={skill.name}
                                        skill={skill}
                                        delay={categoryIndex * 0.2 + skillIndex * 0.1}
                                    />
                                ))}
                            </div>
                        </TiltCard>
                    ))}
                </div>
            </div>

            {/* Tech Icons Row */}
            <div className="text-center">
                <h3 className="text-lg sm:text-xl font-semibold text-white mb-4 sm:mb-6">Technologies I Work With</h3>
                <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 px-2">
                    {['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Python', 'Node.js', 'Three.js', 'Git', 'Tailwind'].map((tech, index) => (
                        <div
                            key={tech}
                            className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-full glass text-xs sm:text-sm text-slate-300 hover:text-sky-400 hover:border-sky-500/50 transition-all duration-300 hover:-translate-y-2 hover:scale-110 cursor-default hover:shadow-lg hover:shadow-sky-500/20"
                            style={{
                                animationDelay: `${index * 0.05}s`
                            }}
                        >
                            {tech}
                        </div>
                    ))}
                </div>
            </div>

            {/* Shimmer animation keyframes */}
            <style>{`
                @keyframes shimmer {
                    0% { transform: translateX(-100%); }
                    100% { transform: translateX(100%); }
                }
            `}</style>
        </div>
    );
}
