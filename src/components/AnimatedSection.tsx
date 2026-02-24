import { useRef, useEffect, memo, type ReactNode } from 'react';
import { gsap } from 'gsap';

interface AnimatedSectionProps {
    children: ReactNode;
    className?: string;
    animation?: 'fadeUp' | 'fadeDown' | 'fadeLeft' | 'fadeRight' | 'scaleUp' | 'blur';
    delay?: number;
    duration?: number;
    threshold?: number;
}

function AnimatedSection({
    children,
    className = '',
    animation = 'fadeUp',
    delay = 0,
    duration = 0.8,
    threshold = 0.1
}: AnimatedSectionProps) {
    const ref = useRef<HTMLDivElement>(null);
    const hasAnimated = useRef(false);

    useEffect(() => {
        const element = ref.current;
        if (!element || hasAnimated.current) return;

        // Check for reduced motion preference
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // Initial state based on animation type
        const initialState: gsap.TweenVars = { opacity: 0 };
        const finalState: gsap.TweenVars = { opacity: 1, delay, duration, ease: 'power3.out' };

        if (prefersReducedMotion) {
            // Simplify animation for reduced motion
            gsap.set(element, { opacity: 1 });
            hasAnimated.current = true;
            return;
        }

        switch (animation) {
            case 'fadeUp':
                initialState.y = 60;
                finalState.y = 0;
                break;
            case 'fadeDown':
                initialState.y = -60;
                finalState.y = 0;
                break;
            case 'fadeLeft':
                initialState.x = 60;
                finalState.x = 0;
                break;
            case 'fadeRight':
                initialState.x = -60;
                finalState.x = 0;
                break;
            case 'scaleUp':
                initialState.scale = 0.8;
                finalState.scale = 1;
                break;
            case 'blur':
                initialState.filter = 'blur(10px)';
                finalState.filter = 'blur(0px)';
                break;
        }

        gsap.set(element, initialState);

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasAnimated.current) {
                    hasAnimated.current = true;
                    gsap.to(element, finalState);
                }
            },
            { threshold }
        );

        observer.observe(element);
        return () => observer.disconnect();
    }, [animation, delay, duration, threshold]);

    return (
        <div ref={ref} className={className}>
            {children}
        </div>
    );
}

export default memo(AnimatedSection);
