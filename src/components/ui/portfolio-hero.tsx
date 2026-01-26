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
    <div className="flex flex-col items-center justify-center transition-transform hover:-translate-y-1 cursor-default">
        <span className="text-xl font-bold text-white sm:text-2xl">{value}</span>
        <span className="text-[10px] uppercase tracking-wider text-blue-300/70 font-medium sm:text-xs">{label}</span>
    </div>
);

// --- MAIN COMPONENT ---
export default function PortfolioHero() {
    const scrollToProjects = () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    };

    const scrollToContact = () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="relative w-full text-white overflow-hidden font-sans min-h-screen">
            {/* 
        BACKGROUND - Dark blue/purple gradient with star effect
      */}
            <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#0a0a2a] via-[#1a1a4a] to-[#2d1b69]">
                {/* Star/particle effect overlay */}
                <div className="absolute inset-0 opacity-30"
                    style={{
                        backgroundImage: `radial-gradient(circle at 20% 30%, rgba(255, 255, 255, 0.15) 1px, transparent 1px),
                              radial-gradient(circle at 60% 70%, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                              radial-gradient(circle at 40% 20%, rgba(255, 255, 255, 0.12) 1px, transparent 1px),
                              radial-gradient(circle at 80% 40%, rgba(255, 255, 255, 0.08) 1px, transparent 1px),
                              radial-gradient(circle at 10% 80%, rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
                        backgroundSize: '80px 80px, 120px 120px, 150px 150px, 100px 100px, 90px 90px'
                    }}
                />
                {/* Additional gradient overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-blue-900/20" />

                {/* Floating orbs */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
                <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
            </div>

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
        @keyframes typing {
          from { width: 0; }
          to { width: 100%; }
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

            <div className="relative z-10 mx-auto max-w-7xl px-4 pt-24 pb-12 sm:px-6 md:pt-32 md:pb-20 lg:px-8 min-h-screen flex flex-col justify-center">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8 items-center">

                    {/* --- LEFT COLUMN --- */}
                    <div className="lg:col-span-7 flex flex-col justify-center space-y-8">

                        {/* Badge */}
                        <div className="animate-fade-in delay-100">
                            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 backdrop-blur-md transition-all hover:bg-emerald-500/20 hover:scale-105 cursor-default">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                </span>
                                <span className="text-xs sm:text-sm font-medium text-emerald-300">
                                    Available for Opportunities
                                </span>
                            </div>
                        </div>

                        {/* Heading */}
                        <div className="animate-fade-in delay-200 space-y-2">
                            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-[0.95]">
                                <span className="block text-white drop-shadow-lg">SATWIK SINGH</span>
                            </h1>
                            <div className="flex items-center gap-3">
                                <div className="h-1 w-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full" />
                                <span className="text-2xl sm:text-3xl lg:text-4xl font-semibold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-float">
                                    3D Web Designer
                                </span>
                            </div>
                        </div>

                        {/* Description */}
                        <p className="animate-fade-in delay-300 max-w-xl text-base sm:text-lg text-blue-200/80 leading-relaxed">
                            Crafting digital experiences with code, creativity & 3D magic.
                            Building responsive, interactive web applications that leave a lasting impression.
                        </p>

                        {/* CTA Buttons */}
                        <div className="animate-fade-in delay-400 flex flex-col sm:flex-row gap-4">
                            <button
                                onClick={scrollToProjects}
                                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-blue-600 px-8 py-4 text-sm font-semibold text-white transition-all hover:scale-[1.03] hover:shadow-lg hover:shadow-purple-500/30 active:scale-[0.98] animate-glow"
                            >
                                <Code2 className="w-4 h-4" />
                                View Projects
                                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </button>

                            <button
                                onClick={scrollToContact}
                                className="group inline-flex items-center justify-center gap-2 rounded-full border border-blue-400/40 bg-blue-500/10 px-8 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-blue-500/20 hover:border-blue-400/60 hover:scale-[1.03]"
                            >
                                <Sparkles className="w-4 h-4" />
                                Contact Me
                            </button>
                        </div>

                        {/* Quick Stats Row */}
                        <div className="animate-fade-in delay-500 flex flex-wrap gap-8 pt-4">
                            <div className="flex flex-col">
                                <span className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">50+</span>
                                <span className="text-xs uppercase tracking-wider text-blue-300/60">Projects</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">4</span>
                                <span className="text-xs uppercase tracking-wider text-blue-300/60">Certifications</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">100+</span>
                                <span className="text-xs uppercase tracking-wider text-blue-300/60">Chess Games</span>
                            </div>
                        </div>
                    </div>

                    {/* --- RIGHT COLUMN --- */}
                    <div className="lg:col-span-5 space-y-6">

                        {/* Stats Card */}
                        <div className="animate-fade-in delay-500 relative overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-blue-900/30 to-purple-900/30 p-8 backdrop-blur-xl shadow-2xl shadow-blue-900/30">
                            {/* Card Glow Effect */}
                            <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />
                            <div className="absolute bottom-0 left-0 -ml-16 -mb-16 h-48 w-48 rounded-full bg-purple-500/20 blur-3xl pointer-events-none" />

                            <div className="relative z-10">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/30 to-purple-500/30 ring-1 ring-blue-400/30 backdrop-blur-sm">
                                        <Target className="h-7 w-7 text-blue-300" />
                                    </div>
                                    <div>
                                        <div className="text-4xl font-bold tracking-tight text-white">50+</div>
                                        <div className="text-sm text-blue-300/80">Projects Completed</div>
                                    </div>
                                </div>

                                {/* Progress Bar Section */}
                                <div className="space-y-3 mb-8">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-blue-300/80">Project Success Rate</span>
                                        <span className="text-white font-medium">98%</span>
                                    </div>
                                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-blue-900/50">
                                        <div className="h-full w-[98%] rounded-full bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 animate-shimmer" />
                                    </div>
                                </div>

                                <div className="h-px w-full bg-gradient-to-r from-transparent via-blue-400/30 to-transparent mb-6" />

                                {/* Mini Stats Grid */}
                                <div className="grid grid-cols-3 gap-4 text-center">
                                    <StatItem value="3+" label="Years Exp" />
                                    <StatItem value="24/7" label="Dedicated" />
                                    <StatItem value="100%" label="Quality" />
                                </div>

                                {/* Tag Pills */}
                                <div className="mt-8 flex flex-wrap gap-2">
                                    <div className="inline-flex items-center gap-1.5 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1.5 text-[10px] font-medium tracking-wide text-green-300">
                                        <span className="relative flex h-2 w-2">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                        </span>
                                        AVAILABLE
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
                        <div className="animate-fade-in delay-600 relative overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-blue-900/30 to-purple-900/30 py-6 backdrop-blur-xl">
                            <h3 className="mb-4 px-6 text-xs font-medium text-blue-300/80 uppercase tracking-wider">Tech Stack</h3>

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
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in delay-700">
                    <div className="w-0.5 h-12 bg-gradient-to-b from-blue-400/80 to-transparent rounded-full" />
                    <span className="text-xs uppercase tracking-widest text-blue-300/60">Scroll</span>
                    <ChevronDown className="w-4 h-4 text-blue-300/60 animate-bounce" />
                </div>
            </div>
        </div>
    );
}
