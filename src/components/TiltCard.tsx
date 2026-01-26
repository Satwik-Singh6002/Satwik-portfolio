import { useRef, useEffect, type ReactNode } from 'react';
import { gsap } from 'gsap';

interface TiltCardProps {
    children: ReactNode;
    className?: string;
    intensity?: number;
    glareEnabled?: boolean;
    scale?: number;
}

export default function TiltCard({
    children,
    className = '',
    intensity = 15,
    glareEnabled = true,
    scale = 1.02
}: TiltCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const glareRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const card = cardRef.current;
        const glare = glareRef.current;
        if (!card) return;

        const handleMouseMove = (e: MouseEvent) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -intensity;
            const rotateY = ((x - centerX) / centerX) * intensity;

            gsap.to(card, {
                rotateX,
                rotateY,
                scale,
                transformPerspective: 1000,
                ease: 'power2.out',
                duration: 0.3
            });

            // Update glare position
            if (glare && glareEnabled) {
                const glareX = (x / rect.width) * 100;
                const glareY = (y / rect.height) * 100;

                gsap.to(glare, {
                    opacity: 0.15,
                    background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.3) 0%, transparent 50%)`,
                    duration: 0.3
                });
            }
        };

        const handleMouseEnter = () => {
            gsap.to(card, {
                boxShadow: '0 30px 60px -15px rgba(14, 165, 233, 0.3), 0 0 30px rgba(124, 58, 237, 0.2)',
                duration: 0.3
            });
        };

        const handleMouseLeave = () => {
            gsap.to(card, {
                rotateX: 0,
                rotateY: 0,
                scale: 1,
                boxShadow: '0 10px 40px -10px rgba(0, 0, 0, 0.2)',
                duration: 0.5,
                ease: 'power2.out'
            });

            if (glare && glareEnabled) {
                gsap.to(glare, {
                    opacity: 0,
                    duration: 0.3
                });
            }
        };

        card.addEventListener('mousemove', handleMouseMove);
        card.addEventListener('mouseenter', handleMouseEnter);
        card.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            card.removeEventListener('mousemove', handleMouseMove);
            card.removeEventListener('mouseenter', handleMouseEnter);
            card.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, [intensity, glareEnabled, scale]);

    return (
        <div
            ref={cardRef}
            className={`relative transform-gpu ${className}`}
            style={{
                transformStyle: 'preserve-3d'
            }}
        >
            {children}

            {/* Glare overlay */}
            {glareEnabled && (
                <div
                    ref={glareRef}
                    className="absolute inset-0 rounded-inherit pointer-events-none opacity-0"
                    style={{
                        borderRadius: 'inherit'
                    }}
                />
            )}
        </div>
    );
}
