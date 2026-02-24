import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';


interface TimelineItem {
    year: string;
    title: string;
    subtitle: string;
    description: string;
    icon: 'graduation' | 'school' | 'work' | 'certificate';
}

const timelineItems: TimelineItem[] = [
    {
        year: '2021 - 2025',
        title: 'Bachelor of Technology',
        subtitle: 'Computer Science and Engineering',
        description: 'Jaipur National University - Pursuing comprehensive education in software development, algorithms, and modern web technologies.',
        icon: 'graduation'
    },
    {
        year: '2020 - 2021',
        title: 'High School Diploma',
        subtitle: 'Science Stream',
        description: 'DAV Public School - Built strong foundation in Mathematics and Computer Science.',
        icon: 'school'
    },
    {
        year: '2024',
        title: 'Web Development Certifications',
        subtitle: 'HTML, CSS, JavaScript, Python',
        description: 'Completed professional certifications to strengthen technical skills and industry knowledge.',
        icon: 'certificate'
    }
];

const iconMap = {
    graduation: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 01.788 0l4 1.714a.999.999 0 01.356.257l2.644-1.131a1 1 0 000-1.84l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
        </svg>
    ),
    school: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 01.788 0l4 1.714a.999.999 0 01.356.257l2.644-1.131a1 1 0 000-1.84l-7-3z" />
            <path d="M5 9.05v6.45a1.5 1.5 0 001.5 1.5h7a1.5 1.5 0 001.5-1.5V9.05l-4.606 1.974a1 1 0 01-.788 0L5 9.05z" />
        </svg>
    ),
    work: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
            <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
        </svg>
    ),
    certificate: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
    )
};

export default function AboutTimeline() {
    const photoRef = useRef<HTMLDivElement>(null);

    // Scroll-triggered animation for profile photo
    useEffect(() => {
        const photo = photoRef.current;
        if (!photo) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    gsap.fromTo(
                        photo,
                        {
                            opacity: 0,
                            x: 50,
                            scale: 0.9
                        },
                        {
                            opacity: 1,
                            x: 0,
                            scale: 1,
                            duration: 0.8,
                            ease: 'power3.out'
                        }
                    );
                }
            },
            { threshold: 0.2 }
        );

        gsap.set(photo, { opacity: 0, x: 50, scale: 0.9 });
        observer.observe(photo);

        return () => observer.disconnect();
    }, []);

    return (
        <div className="space-y-8 sm:space-y-10 md:space-y-12">
            {/* About Introduction with Profile Photo */}
            <div className="flex flex-col lg:flex-row gap-8 sm:gap-10 md:gap-12 items-center">
                {/* Text Content - Left Side */}
                <div className="flex-1 max-w-2xl order-2 lg:order-1">
                    <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-3 sm:mb-4">
                        I'm a passionate and motivated <span className="text-sky-400 font-semibold">Computer Science student</span> at
                        Jaipur National University with strong communication and leadership skills. I enjoy working in team environments,
                        taking initiative, and helping projects move forward with clarity and collaboration.
                    </p>
                    <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-3 sm:mb-4">
                        I possess hands-on knowledge of web development technologies, including{' '}
                        <span className="text-purple-400 font-semibold">HTML, CSS, JavaScript, and Python</span>, and have earned
                        certifications in these areas to strengthen my understanding and skills further.
                    </p>
                    <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                        I'm always eager to learn, grow, and take on new challenges. Whether it's building responsive websites or
                        contributing to creative tech solutions, I bring both technical knowledge and a positive, team-oriented mindset
                        to the table.
                    </p>
                </div>

                {/* Profile Photo - Right Side */}
                <div ref={photoRef} className="flex-shrink-0 order-1 lg:order-2">
                    <div className="relative group">
                        {/* Outer glow effect */}
                        <div className="absolute -inset-1 bg-gradient-to-r from-sky-500 via-purple-500 to-cyan-500 rounded-2xl blur-md opacity-50 group-hover:opacity-75 transition-opacity duration-500" />

                        {/* Gradient border frame */}
                        <div className="relative p-1 bg-gradient-to-r from-sky-500 via-purple-500 to-cyan-500 rounded-xl sm:rounded-2xl">
                            {/* Inner frame */}
                            <div className="bg-slate-900 rounded-lg sm:rounded-xl overflow-hidden">
                                <img
                                    src="/profile.jpg"
                                    alt="Satwik Singh"
                                    loading="lazy"
                                    decoding="async"
                                    className="w-56 h-64 sm:w-64 sm:h-72 md:w-72 md:h-80 object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                        </div>

                        {/* Decorative corner accents */}
                        <div className="absolute -top-1 -left-1 sm:-top-2 sm:-left-2 w-4 h-4 sm:w-6 sm:h-6 border-t-2 border-l-2 border-sky-400 rounded-tl-lg" />
                        <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-4 h-4 sm:w-6 sm:h-6 border-t-2 border-r-2 border-purple-400 rounded-tr-lg" />
                        <div className="absolute -bottom-1 -left-1 sm:-bottom-2 sm:-left-2 w-4 h-4 sm:w-6 sm:h-6 border-b-2 border-l-2 border-cyan-400 rounded-bl-lg" />
                        <div className="absolute -bottom-1 -right-1 sm:-bottom-2 sm:-right-2 w-4 h-4 sm:w-6 sm:h-6 border-b-2 border-r-2 border-sky-400 rounded-br-lg" />

                        {/* Floating animated labels around the photo - hidden on mobile */}
                        <div
                            className="hidden md:block absolute -right-20 top-6 px-3 py-1.5 glass rounded-lg text-sm text-sky-400 font-medium shadow-lg shadow-sky-500/20 cursor-pointer hover:scale-110 transition-transform floating-label"
                            style={{ animation: 'floatLabel1 4s ease-in-out infinite' }}
                        >
                            <span className="flex items-center gap-1.5">
                                <span>💻</span> Developer
                            </span>
                        </div>
                        <div
                            className="hidden md:block absolute -left-24 top-1/2 -translate-y-1/2 px-3 py-1.5 glass rounded-lg text-sm text-purple-400 font-medium shadow-lg shadow-purple-500/20 cursor-pointer hover:scale-110 transition-transform floating-label"
                            style={{ animation: 'floatLabel2 5s ease-in-out infinite', animationDelay: '0.5s' }}
                        >
                            <span className="flex items-center gap-1.5">
                                <span>♟️</span> Chess Player
                            </span>
                        </div>
                        <div
                            className="hidden md:block absolute -right-16 bottom-6 px-3 py-1.5 glass rounded-lg text-sm text-cyan-400 font-medium shadow-lg shadow-cyan-500/20 cursor-pointer hover:scale-110 transition-transform floating-label"
                            style={{ animation: 'floatLabel3 4.5s ease-in-out infinite', animationDelay: '1s' }}
                        >
                            <span className="flex items-center gap-1.5">
                                <span>🎓</span> Student
                            </span>
                        </div>
                    </div>

                    {/* Floating label animations */}
                    <style>{`
                        @keyframes floatLabel1 {
                            0%, 100% {
                                transform: translate(0, 0) rotate(0deg);
                            }
                            25% {
                                transform: translate(-8px, -12px) rotate(2deg);
                            }
                            50% {
                                transform: translate(5px, -20px) rotate(-1deg);
                            }
                            75% {
                                transform: translate(10px, -8px) rotate(1deg);
                            }
                        }
                        @keyframes floatLabel2 {
                            0%, 100% {
                                transform: translate(0, -50%) rotate(0deg);
                            }
                            25% {
                                transform: translate(10px, calc(-50% + 15px)) rotate(-2deg);
                            }
                            50% {
                                transform: translate(-5px, calc(-50% - 10px)) rotate(1deg);
                            }
                            75% {
                                transform: translate(8px, calc(-50% + 5px)) rotate(-1deg);
                            }
                        }
                        @keyframes floatLabel3 {
                            0%, 100% {
                                transform: translate(0, 0) rotate(0deg);
                            }
                            25% {
                                transform: translate(12px, 8px) rotate(-2deg);
                            }
                            50% {
                                transform: translate(-8px, 15px) rotate(1deg);
                            }
                            75% {
                                transform: translate(-5px, -10px) rotate(-1deg);
                            }
                        }
                        .floating-label {
                            will-change: transform;
                        }
                        .floating-label:hover {
                            animation-play-state: paused !important;
                        }
                    `}</style>
                </div>
            </div>

            {/* Timeline */}
            <div className="relative">
                {/* Section Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-6 sm:mb-8 flex items-center gap-2 sm:gap-3">
                    <span className="text-sky-400">📚</span>
                    My Journey
                </h3>

                {/* Vertical line */}
                <div className="absolute left-6 sm:left-8 top-12 sm:top-16 bottom-0 w-0.5 bg-gradient-to-b from-sky-500 via-purple-500 to-cyan-500 hidden md:block" />

                <div className="space-y-6 sm:space-y-8">
                    {timelineItems.map((item, index) => (
                        <div
                            key={index}
                            className="relative flex gap-4 sm:gap-6 group"
                        >
                            {/* Icon */}
                            <div className="relative z-10 flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-lg sm:rounded-xl bg-gradient-to-br from-sky-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center text-sky-400 group-hover:scale-110 group-hover:border-sky-500/50 transition-all duration-300">
                                <div className="w-5 h-5 sm:w-6 sm:h-6">
                                    {iconMap[item.icon]}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="flex-1 card group-hover:border-sky-500/30">
                                <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
                                    <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 text-xs font-semibold rounded-full bg-sky-500/20 text-sky-400 border border-sky-500/30">
                                        {item.year}
                                    </span>
                                </div>
                                <h3 className="text-lg sm:text-xl font-bold text-white mb-1 group-hover:text-sky-400 transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-sm sm:text-base text-purple-400 font-medium mb-1.5 sm:mb-2">
                                    {item.subtitle}
                                </p>
                                <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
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
