import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';

// Custom hook for scroll-triggered animations
export function useScrollReveal<T extends HTMLElement>(
    options?: IntersectionObserverInit
) {
    const ref = useRef<T>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !isVisible) {
                    setIsVisible(true);

                    // Animate with GSAP
                    gsap.fromTo(
                        element,
                        {
                            opacity: 0,
                            y: 50,
                            scale: 0.95
                        },
                        {
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            duration: 0.8,
                            ease: 'power3.out'
                        }
                    );
                }
            },
            { threshold: 0.1, ...options }
        );

        // Set initial state
        gsap.set(element, { opacity: 0, y: 50, scale: 0.95 });

        observer.observe(element);
        return () => observer.disconnect();
    }, [isVisible, options]);

    return { ref, isVisible };
}

// Custom hook for staggered children animations
export function useStaggerReveal<T extends HTMLElement>(delay: number = 0.1) {
    const containerRef = useRef<T>(null);
    const [hasAnimated, setHasAnimated] = useState(false);

    useEffect(() => {
        const container = containerRef.current;
        if (!container || hasAnimated) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setHasAnimated(true);

                    const children = container.children;
                    gsap.fromTo(
                        children,
                        {
                            opacity: 0,
                            y: 30,
                            scale: 0.9
                        },
                        {
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            duration: 0.6,
                            stagger: delay,
                            ease: 'power3.out'
                        }
                    );
                }
            },
            { threshold: 0.1 }
        );

        // Set initial state for children
        const children = container.children;
        gsap.set(children, { opacity: 0, y: 30, scale: 0.9 });

        observer.observe(container);
        return () => observer.disconnect();
    }, [delay, hasAnimated]);

    return containerRef;
}

// 3D Tilt effect hook
export function useTilt3D<T extends HTMLElement>(intensity: number = 10) {
    const ref = useRef<T>(null);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const handleMouseMove = (e: MouseEvent) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -intensity;
            const rotateY = ((x - centerX) / centerX) * intensity;

            gsap.to(element, {
                rotateX,
                rotateY,
                transformPerspective: 1000,
                ease: 'power2.out',
                duration: 0.3
            });
        };

        const handleMouseLeave = () => {
            gsap.to(element, {
                rotateX: 0,
                rotateY: 0,
                duration: 0.5,
                ease: 'power2.out'
            });
        };

        element.addEventListener('mousemove', handleMouseMove);
        element.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            element.removeEventListener('mousemove', handleMouseMove);
            element.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, [intensity]);

    return ref;
}

// Typing animation hook
export function useTypingAnimation(
    texts: string[],
    typingSpeed: number = 100,
    deletingSpeed: number = 50,
    pauseDuration: number = 2000
) {
    const [displayText, setDisplayText] = useState('');
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isTyping, setIsTyping] = useState(true);

    useEffect(() => {
        const currentText = texts[currentIndex];
        let timeout: ReturnType<typeof setTimeout>;

        if (isTyping) {
            if (displayText.length < currentText.length) {
                timeout = setTimeout(() => {
                    setDisplayText(currentText.slice(0, displayText.length + 1));
                }, typingSpeed);
            } else {
                timeout = setTimeout(() => {
                    setIsTyping(false);
                }, pauseDuration);
            }
        } else {
            if (displayText.length > 0) {
                timeout = setTimeout(() => {
                    setDisplayText(displayText.slice(0, -1));
                }, deletingSpeed);
            } else {
                setCurrentIndex((prev) => (prev + 1) % texts.length);
                setIsTyping(true);
            }
        }

        return () => clearTimeout(timeout);
    }, [displayText, isTyping, currentIndex, texts, typingSpeed, deletingSpeed, pauseDuration]);

    return displayText;
}

// Parallax scroll hook
export function useParallax<T extends HTMLElement>(speed: number = 0.5) {
    const ref = useRef<T>(null);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const handleScroll = () => {
            const scrollY = window.scrollY;
            const rect = element.getBoundingClientRect();
            const elementTop = rect.top + scrollY;
            const offset = (scrollY - elementTop) * speed;

            gsap.to(element, {
                y: offset,
                duration: 0.1,
                ease: 'none'
            });
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [speed]);

    return ref;
}

// Magnetic button effect
export function useMagnetic<T extends HTMLElement>(strength: number = 0.3) {
    const ref = useRef<T>(null);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const handleMouseMove = (e: MouseEvent) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            gsap.to(element, {
                x: x * strength,
                y: y * strength,
                duration: 0.3,
                ease: 'power2.out'
            });
        };

        const handleMouseLeave = () => {
            gsap.to(element, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: 'elastic.out(1, 0.3)'
            });
        };

        element.addEventListener('mousemove', handleMouseMove);
        element.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            element.removeEventListener('mousemove', handleMouseMove);
            element.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, [strength]);

    return ref;
}
