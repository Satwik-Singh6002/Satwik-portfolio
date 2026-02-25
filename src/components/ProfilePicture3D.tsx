import { useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';

interface ProfilePicture3DProps {
    src: string;
    alt: string;
    size?: number;
    className?: string;
}

export default function ProfilePicture3D({
    src,
    alt,
    size = 200,
    className = ''
}: ProfilePicture3DProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLImageElement>(null);
    const glowRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        const container = containerRef.current;
        const image = imageRef.current;
        const glow = glowRef.current;
        if (!container || !image || !glow) return;

        const handleMouseMove = (e: MouseEvent) => {
            const rect = container.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -20;
            const rotateY = ((x - centerX) / centerX) * 20;

            gsap.to(image, {
                rotateX,
                rotateY,
                scale: 1.1,
                duration: 0.3,
                ease: 'power2.out'
            });

            // Move glow based on cursor
            gsap.to(glow, {
                x: (x - centerX) * 0.3,
                y: (y - centerY) * 0.3,
                opacity: 0.8,
                duration: 0.3
            });
        };

        const handleMouseEnter = () => {
            setIsHovered(true);
            gsap.to(image, {
                boxShadow: '0 25px 60px -10px rgba(14, 165, 233, 0.5), 0 0 40px rgba(124, 58, 237, 0.3)',
                duration: 0.4
            });
        };

        const handleMouseLeave = () => {
            setIsHovered(false);
            gsap.to(image, {
                rotateX: 0,
                rotateY: 0,
                scale: 1,
                boxShadow: '0 10px 40px -10px rgba(14, 165, 233, 0.3)',
                duration: 0.5,
                ease: 'power2.out'
            });
            gsap.to(glow, {
                x: 0,
                y: 0,
                opacity: 0.4,
                duration: 0.5
            });
        };

        container.addEventListener('mousemove', handleMouseMove);
        container.addEventListener('mouseenter', handleMouseEnter);
        container.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            container.removeEventListener('mousemove', handleMouseMove);
            container.removeEventListener('mouseenter', handleMouseEnter);
            container.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, []);

    // Floating animation on load
    useEffect(() => {
        const image = imageRef.current;
        if (!image) return;

        gsap.to(image, {
            y: -10,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });
    }, []);

    return (
        <div
            ref={containerRef}
            className={`relative cursor-pointer ${className}`}
            style={{
                width: size,
                height: size,
                perspective: '1000px'
            }}
        >
            {/* Animated glow ring */}
            <div
                ref={glowRef}
                className="absolute inset-0 rounded-full opacity-40 pointer-events-none"
                style={{
                    background: 'conic-gradient(from 0deg, #0ea5e9, #7c3aed, #06b6d4, #0ea5e9)',
                    filter: 'blur(20px)',
                    animation: 'spin 8s linear infinite'
                }}
            />

            {/* Border ring with gradient */}
            <div
                className="absolute inset-0 rounded-full p-1"
                style={{
                    background: 'linear-gradient(135deg, #0ea5e9 0%, #7c3aed 50%, #06b6d4 100%)',
                    animation: 'gradient 4s ease infinite',
                    backgroundSize: '200% 200%'
                }}
            >
                <div className="w-full h-full rounded-full bg-slate-900" />
            </div>

            {/* Profile image */}
            <img
                ref={imageRef}
                src={src}
                alt={alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-2 rounded-full object-cover"
                style={{
                    transformStyle: 'preserve-3d',
                    boxShadow: '0 10px 40px -10px rgba(14, 165, 233, 0.3)',
                    border: '3px solid transparent'
                }}
            />

            {/* Shine effect overlay */}
            <div
                className="absolute inset-2 rounded-full pointer-events-none overflow-hidden"
                style={{
                    background: isHovered
                        ? 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, transparent 50%, rgba(255,255,255,0.1) 100%)'
                        : 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 100%)'
                }}
            />

            {/* Particle effects around image */}
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(6)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-2 h-2 rounded-full bg-sky-400"
                        style={{
                            top: `${50 + 45 * Math.cos((i * Math.PI * 2) / 6)}%`,
                            left: `${50 + 45 * Math.sin((i * Math.PI * 2) / 6)}%`,
                            transform: 'translate(-50%, -50%)',
                            opacity: isHovered ? 0.8 : 0.3,
                            animation: `pulse ${1 + i * 0.2}s ease-in-out infinite`,
                            animationDelay: `${i * 0.1}s`
                        }}
                    />
                ))}
            </div>

            {/* CSS for spin animation */}
            <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.3; }
          50% { transform: translate(-50%, -50%) scale(1.5); opacity: 0.8; }
        }
      `}</style>
        </div>
    );
}
