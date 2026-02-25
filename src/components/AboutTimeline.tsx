import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { User, Code2, Trophy, GraduationCap, MapPin, Calendar, Heart, BookOpen, Brain, Rocket } from 'lucide-react';
import TiltCard from './TiltCard';

gsap.registerPlugin(ScrollTrigger);

interface TimelineItem {
    year: string;
    title: string;
    subtitle: string;
    description: string;
    icon: React.ReactNode;
}

const timelineItems: TimelineItem[] = [
    {
        year: '2021 - 2025',
        title: 'Bachelor of Technology',
        subtitle: 'Computer Science and Engineering',
        description: 'Jaipur National University - Currently in my 2nd year, pursuing a comprehensive education in software development, algorithms, and modern web technologies.',
        icon: <GraduationCap className="w-6 h-6" />
    },
    {
        year: '2020 - 2021',
        title: 'High School Diploma',
        subtitle: 'Science Stream',
        description: 'DAV Public School - Built strong foundation in Mathematics and Computer Science.',
        icon: <BookOpen className="w-6 h-6" />
    },
    {
        year: '2024',
        title: 'Web Certifications',
        subtitle: 'HTML, CSS, JS, Python',
        description: 'Completed professional certifications to strengthen technical skills and industry knowledge.',
        icon: <Trophy className="w-6 h-6" />
    }
];

const traits = [
    { label: 'Creative Solver', icon: <Brain className="text-sky-400" />, desc: 'Solving complex problems with innovative code.' },
    { label: 'Fast Learner', icon: <Rocket className="text-purple-400" />, desc: 'Eager to adopt new tech and paradigms.' },
    { label: 'Team Player', icon: <Heart className="text-rose-400" />, desc: 'Collaborative mindset for project success.' },
];

export default function AboutTimeline() {
    const photoRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const timelineRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Staggered entrance for content
        if (contentRef.current) {
            gsap.fromTo(contentRef.current.children,
                { opacity: 0, x: -30 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 0.8,
                    stagger: 0.2,
                    scrollTrigger: {
                        trigger: contentRef.current,
                        start: 'top 80%',
                        toggleActions: 'play none none none'
                    }
                }
            );
        }

        // Timeline items animation
        if (timelineRef.current) {
            const items = timelineRef.current.querySelectorAll('.timeline-item');
            items.forEach((item, i) => {
                gsap.fromTo(item,
                    { opacity: 0, y: 30 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.6,
                        delay: i * 0.1,
                        scrollTrigger: {
                            trigger: item,
                            start: 'top 90%',
                            toggleActions: 'play none none none'
                        }
                    }
                );
            });
        }
    }, []);

    return (
        <div className="space-y-20">
            {/* Top Interactive Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Visual Side - Photo & Floating Labels */}
                <div className="relative flex justify-center order-1 lg:order-2">
                    <div ref={photoRef} className="relative group">
                        {/* Interactive Photo Frame */}
                        <TiltCard intensity={15} glareEnabled>
                            <div className="relative p-1 bg-gradient-to-tr from-sky-500/50 via-purple-500/50 to-cyan-500/50 rounded-2xl overflow-hidden shadow-2xl">
                                <div className="bg-slate-900 rounded-xl overflow-hidden aspect-[4/5] w-64 sm:w-80">
                                    <img
                                        src="/profile.jpg"
                                        alt="Satwik Singh"
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                                    />
                                    {/* Glass Overlay on Hover */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                                        <div className="space-y-1">
                                            <p className="text-white font-bold">Satwik Singh</p>
                                            <p className="text-sky-400 text-xs">Based in Jaipur, India 🇮🇳</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </TiltCard>

                        {/* Animated Floating Labels */}
                        <div className="absolute -top-10 -right-8 sm:-right-12 animate-bounce transition-all duration-300 hover:scale-110 cursor-pointer pointer-events-auto z-20" style={{ animationDuration: '3s' }}>
                            <div className="glass px-4 py-2 rounded-xl flex items-center gap-2 border border-sky-500/30 shadow-lg shadow-sky-500/10">
                                <Code2 className="w-4 h-4 text-sky-400" />
                                <span className="text-sm font-bold text-white">Full-Stack Dev</span>
                            </div>
                        </div>

                        <div className="absolute top-1/2 -left-24 sm:-left-32 -translate-y-1/2 animate-bounce transition-all duration-300 hover:scale-110 cursor-pointer pointer-events-auto z-20" style={{ animationDuration: '4s', animationDelay: '0.5s' }}>
                            <div className="glass px-4 py-2 rounded-xl flex items-center gap-2 border border-purple-500/30 shadow-lg shadow-purple-500/10">
                                <Trophy className="w-4 h-4 text-purple-400" />
                                <span className="text-sm font-bold text-white whitespace-nowrap">Chess Expert</span>
                            </div>
                        </div>

                        <div className="absolute -bottom-10 -right-6 sm:-right-10 animate-bounce transition-all duration-300 hover:scale-110 cursor-pointer pointer-events-auto z-20" style={{ animationDuration: '3.5s', animationDelay: '1s' }}>
                            <div className="glass px-4 py-2 rounded-xl flex items-center gap-2 border border-emerald-500/30 shadow-lg shadow-emerald-500/10">
                                <User className="w-4 h-4 text-emerald-400" />
                                <span className="text-sm font-bold text-white whitespace-nowrap">2nd Year B.Tech</span>
                            </div>
                        </div>

                        {/* Corner Accents - Perfectly aligned with frame */}
                        <div className="absolute -top-2 -left-2 w-16 h-16 border-t-2 border-l-2 border-sky-400/50 rounded-tl-3xl pointer-events-none group-hover:-top-3 group-hover:-left-3 transition-all duration-300" />
                        <div className="absolute -bottom-2 -right-2 w-16 h-16 border-b-2 border-r-2 border-purple-400/50 rounded-br-3xl pointer-events-none group-hover:-bottom-3 group-hover:-right-3 transition-all duration-300" />
                    </div>
                </div>

                {/* Content Side */}
                <div ref={contentRef} className="space-y-8 order-2 lg:order-1">
                    <div className="space-y-4">
                        <div className="flex items-center gap-3 text-sky-400 font-mono text-sm tracking-widest uppercase">
                            <span className="w-8 h-px bg-sky-400"></span>
                            Introduction
                        </div>
                        <h3 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                            Blending <span className="gradient-text">Engineering</span> with <span className="gradient-text">Creativity</span>
                        </h3>
                    </div>

                    <p className="text-slate-400 text-lg leading-relaxed">
                        I'm a final-year Computer Science student fueled by the art of building digital worlds.
                        My journey isn't just about syntax; it's about <span className="text-white font-medium">solving real-world problems</span> through elegant code and immersive user experiences.
                    </p>

                    {/* Quick Info Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 transition-colors hover:bg-white/10 group">
                            <MapPin className="w-5 h-5 text-sky-400 mb-2 group-hover:scale-110 transition-transform" />
                            <p className="text-xs uppercase tracking-widest text-slate-500 mb-1">Location</p>
                            <p className="text-sm font-bold text-white">Jaipur, India</p>
                        </div>
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 transition-colors hover:bg-white/10 group">
                            <Calendar className="w-5 h-5 text-purple-400 mb-2 group-hover:scale-110 transition-transform" />
                            <p className="text-xs uppercase tracking-widest text-slate-500 mb-1">Status</p>
                            <p className="text-sm font-bold text-white">Second Year B.Tech</p>
                        </div>
                    </div>

                    {/* Key Traits Row */}
                    <div className="flex flex-wrap gap-6 pt-4">
                        {traits.map((trait) => (
                            <div key={trait.label} className="flex gap-4 group">
                                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-white/10 transition-colors">
                                    {trait.icon}
                                </div>
                                <div>
                                    <p className="font-bold text-white text-sm">{trait.label}</p>
                                    <p className="text-xs text-slate-500">{trait.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Visual Timeline Section */}
            <div className="space-y-12">
                <div className="text-center space-y-2">
                    <h4 className="text-2xl font-bold text-white">My Academic Path</h4>
                    <p className="text-slate-500">Milestones that shaped my technical foundation</p>
                </div>

                <div ref={timelineRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
                    {/* Horizontal Connector Line (Hidden on Mobile) */}
                    <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent hidden md:block -translate-y-1/2" />

                    {timelineItems.map((item, idx) => (
                        <div key={idx} className="timeline-item group relative">
                            {/* The Card */}
                            <div className="bg-slate-900/50 border border-white/5 hover:border-sky-500/30 p-8 rounded-3xl transition-all duration-300 hover:-translate-y-2 group-hover:shadow-[0_20px_40px_-15px_rgba(14,165,233,0.15)] relative z-10">
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-500/10 to-purple-500/10 border border-white/10 flex items-center justify-center text-sky-400 mb-6 group-hover:scale-110 group-hover:text-white group-hover:bg-sky-500 transition-all duration-500">
                                    {item.icon}
                                </div>

                                <span className="inline-block px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 text-[10px] font-bold uppercase tracking-widest mb-4">
                                    {item.year}
                                </span>

                                <h5 className="text-xl font-bold text-white mb-1">{item.title}</h5>
                                <p className="text-sm text-purple-400 font-medium mb-4">{item.subtitle}</p>
                                <p className="text-sm text-slate-400 leading-relaxed line-clamp-3 group-hover:line-clamp-none transition-all duration-500">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
