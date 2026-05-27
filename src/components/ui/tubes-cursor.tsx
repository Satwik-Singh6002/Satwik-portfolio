import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import TypingText from '../TypingText';

// @ts-ignore
window.THREE = THREE;

// Suppress "Multiple instances of Three.js being imported" warnings from pre-bundled assets
if (typeof window !== 'undefined') {
    const originalWarn = console.warn;
    console.warn = (...args: any[]) => {
        if (args[0] && typeof args[0] === 'string' && args[0].includes('Multiple instances of Three.js')) {
            return;
        }
        originalWarn(...args);
    };
}

import {
    ArrowRight,
    Target,
    Crown,
    Star,
    Hexagon,
    Triangle,
    Command,
    Ghost,
    Gem,
    Cpu,
    Code2,
    Sparkles,
    ChevronDown
} from "lucide-react";

// --- MOCK BRANDS/TECHNOLOGIES ---
const TECHNOLOGIES = [
    { name: "React", icon: Hexagon },
    { name: "TypeScript", icon: Triangle },
    { name: "Three.js", icon: Command },
    { name: "Node.js", icon: Ghost },
    { name: "Next.js", icon: Gem },
    { name: "Tailwind", icon: Cpu },
];

// --- SUB-COMPONENTS ---
const StatItem = ({ value, label }: { value: string; label: string }) => (
    <div className="flex flex-col items-center justify-center transition-transform hover:-translate-y-1 cursor-default pointer-events-auto">
        <span className="text-xl font-bold text-white sm:text-2xl">{value}</span>
        <span className="text-[10px] uppercase tracking-wider text-blue-300/70 font-medium sm:text-xs">{label}</span>
    </div>
);

export default function TubesCursor() {
    // useRef to get a persistent reference to the canvas element
    const canvasRef = useRef<HTMLCanvasElement>(null);
    // useRef to hold the animation instance so we can call its methods
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const appRef = useRef<any>(null);

    /**
     * Generates an array of random hex color strings.
     * @param {number} count - The number of random colors to generate.
     * @returns {string[]} An array of color strings.
     */
    const randomColors = (count: number) => {
        return new Array(count)
            .fill(0)
            .map(() => "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'));
    };

    // This effect runs once when the component mounts
    useEffect(() => {
        let isMounted = true;
        let appInstance: any = null;

        // Load the local component dynamically to split it into a separate chunk
        // @ts-ignore
        import('threejs-components/build/cursors/tubes1.min.js')
            .then((module) => {
                if (!isMounted) return;

                const TubesCursorLib = module.default;
                if (!TubesCursorLib) {
                    console.error("TubesCursor library default export not found");
                    return;
                }

                if (canvasRef.current) {
                    appInstance = TubesCursorLib(canvasRef.current, {
                        tubes: {
                            colors: ["#5e72e4", "#8965e0", "#f5365c"],
                            lights: {
                                intensity: 200,
                                colors: ["#21d4fd", "#b721ff", "#f4d03f", "#11cdef"]
                            }
                        }
                    });
                    appRef.current = appInstance;

                    // Force a resize event to ensure Three.js renders correctly
                    window.dispatchEvent(new Event('resize'));
                }
            })
            .catch((err) => console.error("Failed to load TubesCursor module:", err));

        return () => {
            isMounted = false;
            if (appInstance && typeof appInstance.dispose === 'function') {
                appInstance.dispose();
            }
            if (appRef.current && typeof appRef.current.dispose === 'function') {
                appRef.current.dispose();
                appRef.current = null;
            }
        };
    }, []);

    // Handles click events on the main container
    const handleClick = () => {
        if (appRef.current) {
            const newTubeColors = randomColors(3);
            const newLightColors = randomColors(4);

            // Update the colors in the running animation
            appRef.current.tubes.setColors(newTubeColors);
            appRef.current.tubes.setLightsColors(newLightColors);
        }
    };

    const scrollToProjects = () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    };

    const scrollToContact = () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        // Main container with full-screen styles and click handler
        <div
            onClick={handleClick}
            className="relative w-full text-white overflow-hidden font-sans min-h-screen cursor-pointer"
        >
            {/* Canvas element for the animation, positioned behind everything else */}
            <canvas ref={canvasRef} className="absolute inset-0 z-0 w-full h-full" />

            {/* SCOPED ANIMATIONS */}
            <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(96, 165, 250, 0.3); }
          50% { box-shadow: 0 0 40px rgba(96, 165, 250, 0.5), 0 0 60px rgba(168, 85, 247, 0.3); }
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .animate-fade-in {
          animation: fadeSlideIn 0.8s ease-out forwards;
          opacity: 0;
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-glow {
          animation: glow 3s ease-in-out infinite;
        }
        .animate-shimmer {
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
          background-size: 200% 100%;
          animation: shimmer 3s infinite;
        }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-400 { animation-delay: 0.4s; }
        .delay-500 { animation-delay: 0.5s; }
        .delay-600 { animation-delay: 0.6s; }
        .delay-700 { animation-delay: 0.7s; }
      `}</style>

            {/* Hero Content Overlay */}
            <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 md:px-16 pt-20 pb-8 min-h-screen flex flex-col justify-center pointer-events-none">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-20 items-center">

                    {/* --- LEFT COLUMN --- */}
                    <div className="lg:col-span-7 flex flex-col justify-center space-y-8">

                        {/* Badge */}
                        <div className="animate-fade-in delay-100">
                            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 backdrop-blur-md transition-all hover:bg-emerald-500/20 hover:scale-105 cursor-default pointer-events-auto">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                </span>
                                <span className="text-xs sm:text-sm font-medium text-emerald-300">
                                    3rd Year B.Tech Student
                                </span>
                            </div>
                        </div>

                        {/* Heading */}
                        <div className="animate-fade-in delay-200 space-y-2">
                            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-[0.95]">
                                <span className="block text-white drop-shadow-lg" style={{ textShadow: '0 0 40px rgba(96, 165, 250, 0.3), 0 0 80px rgba(168, 85, 247, 0.15)' }}>SATWIK SINGH</span>
                            </h1>
                            <div className="flex items-center gap-3">
                                <div className="h-1 w-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full" />
                                {/* Typing Text Animation */}
                                <TypingText
                                    texts={["3D Web Designer", "Full Stack Developer", "Creative Coder", "UI/UX Enthusiast"]}
                                    className="text-2xl sm:text-3xl lg:text-4xl font-semibold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-float"
                                    cursorClassName="bg-blue-400"
                                />
                            </div>
                        </div>

                        {/* Description */}
                        <p className="animate-fade-in delay-300 max-w-xl text-base sm:text-lg text-blue-200/80 leading-relaxed">
                            Crafting digital experiences with code, creativity & 3D magic.
                            Building responsive, interactive web applications that leave a lasting impression.
                        </p>

                        {/* CTA Buttons */}
                        <div className="animate-fade-in delay-400 flex flex-col sm:flex-row gap-4 pointer-events-auto">
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    scrollToProjects();
                                }}
                                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-blue-600 px-8 py-4 text-sm font-semibold text-white transition-all hover:scale-[1.03] hover:shadow-lg hover:shadow-purple-500/30 active:scale-[0.98] animate-glow"
                            >
                                <Code2 className="w-4 h-4" />
                                View Projects
                                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </button>

                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    scrollToContact();
                                }}
                                className="group inline-flex items-center justify-center gap-2 rounded-full border border-blue-400/40 bg-blue-500/10 px-8 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-blue-500/20 hover:border-blue-400/60 hover:scale-[1.03]"
                            >
                                <Sparkles className="w-4 h-4" />
                                Contact Me
                            </button>
                        </div>

                        {/* Quick Stats Row */}
                        <div className="animate-fade-in delay-500 flex flex-wrap gap-8 pt-4">
                            <div className="flex flex-col">
                                <span className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">4+</span>
                                <span className="text-xs uppercase tracking-wider text-blue-300/60">Projects</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">5+</span>
                                <span className="text-xs uppercase tracking-wider text-blue-300/60">Certifications</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">100+</span>
                                <span className="text-xs uppercase tracking-wider text-blue-300/60">Chess Games</span>
                            </div>
                        </div>
                    </div>

                    {/* --- RIGHT COLUMN --- */}
                    <div className="lg:col-span-5 space-y-4 sm:space-y-5 md:space-y-6 pointer-events-auto">

                        {/* Stats Card */}
                        <div className="animate-fade-in delay-500 relative overflow-hidden rounded-2xl sm:rounded-3xl border border-blue-400/20 bg-gradient-to-br from-blue-900/10 to-purple-900/10 p-6 sm:p-7 md:p-8 backdrop-blur-sm shadow-2xl shadow-blue-900/30 hover:backdrop-blur-md transition-all">
                            {/* Card Glow Effect */}
                            <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
                            <div className="absolute bottom-0 left-0 -ml-16 -mb-16 h-48 w-48 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

                            <div className="relative z-10">
                                <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
                                    <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-xl sm:rounded-2xl bg-gradient-to-br from-blue-500/30 to-purple-500/30 ring-1 ring-blue-400/30 backdrop-blur-sm">
                                        <Target className="h-6 w-6 sm:h-7 sm:w-7 text-blue-300" />
                                    </div>
                                    <div>
                                        <div className="text-3xl sm:text-4xl font-bold tracking-tight text-white">4+</div>
                                        <div className="text-xs sm:text-sm text-blue-300/80">Projects Completed</div>
                                    </div>
                                </div>

                                {/* Progress Bar Section */}
                                <div className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
                                    <div className="flex justify-between text-xs sm:text-sm">
                                        <span className="text-blue-300/80">Project Success Rate</span>
                                        <span className="text-white font-medium">98%</span>
                                    </div>
                                    <div className="h-2 sm:h-2.5 w-full overflow-hidden rounded-full bg-blue-900/50">
                                        <div className="h-full w-[98%] rounded-full bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 animate-shimmer" />
                                    </div>
                                </div>

                                <div className="h-px w-full bg-gradient-to-r from-transparent via-blue-400/30 to-transparent mb-4 sm:mb-6" />

                                {/* Mini Stats Grid */}
                                <div className="grid grid-cols-3 gap-2 sm:gap-4 text-center">
                                    <StatItem value="3+" label="Months Exp" />
                                    <StatItem value="24/7" label="Dedicated" />
                                    <StatItem value="100%" label="Quality" />
                                </div>

                                {/* Tag Pills */}
                                <div className="mt-6 sm:mt-8 flex flex-wrap gap-1.5 sm:gap-2">
                                    <div className="inline-flex items-center gap-1.5 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1.5 text-[10px] font-medium tracking-wide text-green-300">
                                        <span className="relative flex h-2 w-2">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                        </span>
                                        B.TECH STUDENT
                                    </div>
                                    <div className="inline-flex items-center gap-1.5 rounded-full border border-yellow-500/30 bg-yellow-500/10 px-3 py-1.5 text-[10px] font-medium tracking-wide text-yellow-300">
                                        <Crown className="w-3 h-3 text-yellow-400" />
                                        FULL-STACK
                                    </div>
                                    <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1.5 text-[10px] font-medium tracking-wide text-purple-300">
                                        <Star className="w-3 h-3 text-purple-400 fill-purple-400" />
                                        3D DESIGN
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Tech Stack Marquee Card */}
                        <div className="animate-fade-in delay-600 relative overflow-hidden rounded-2xl sm:rounded-3xl border border-blue-400/20 bg-gradient-to-br from-blue-900/10 to-purple-900/10 py-4 sm:py-5 md:py-6 backdrop-blur-sm">
                            <h3 className="mb-3 sm:mb-4 px-4 sm:px-6 text-xs font-medium text-blue-300/80 uppercase tracking-wider">Tech Stack</h3>

                            <div
                                className="relative flex overflow-hidden"
                                style={{
                                    maskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
                                    WebkitMaskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)"
                                }}
                            >
                                <div className="animate-marquee flex gap-10 whitespace-nowrap px-4">
                                    {[...TECHNOLOGIES, ...TECHNOLOGIES, ...TECHNOLOGIES].map((tech, i) => (
                                        <div
                                            key={i}
                                            className="flex items-center gap-2 opacity-70 transition-all hover:opacity-100 hover:scale-110 cursor-default"
                                        >
                                            <tech.icon className="h-5 w-5 text-blue-300" />
                                            <span className="text-base font-semibold text-white tracking-tight">
                                                {tech.name}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in delay-700 pointer-events-none">
                    <div className="w-0.5 h-12 bg-gradient-to-b from-blue-400/80 to-transparent rounded-full" />
                    <span className="text-xs uppercase tracking-widest text-blue-300/60">Scroll</span>
                    <ChevronDown className="w-4 h-4 text-blue-300/60 animate-bounce" />
                </div>
            </div>
        </div>
    );
}
