import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface FloatingShape {
    id: number;
    type: 'circle' | 'square' | 'triangle' | 'hexagon';
    size: number;
    x: number;
    y: number;
    color: string;
    blur: number;
    opacity: number;
    duration: number;
}

export default function FloatingBackground() {
    const containerRef = useRef<HTMLDivElement>(null);

    const shapes: FloatingShape[] = [
        { id: 1, type: 'circle', size: 300, x: 10, y: 20, color: 'rgba(14, 165, 233, 0.15)', blur: 60, opacity: 0.4, duration: 20 },
        { id: 2, type: 'circle', size: 200, x: 80, y: 70, color: 'rgba(124, 58, 237, 0.15)', blur: 50, opacity: 0.3, duration: 25 },
        { id: 3, type: 'square', size: 150, x: 60, y: 10, color: 'rgba(6, 182, 212, 0.1)', blur: 40, opacity: 0.25, duration: 18 },
        { id: 4, type: 'hexagon', size: 120, x: 20, y: 80, color: 'rgba(16, 185, 129, 0.1)', blur: 35, opacity: 0.2, duration: 22 },
        { id: 5, type: 'triangle', size: 180, x: 90, y: 30, color: 'rgba(244, 63, 94, 0.1)', blur: 45, opacity: 0.25, duration: 28 },
        { id: 6, type: 'circle', size: 100, x: 40, y: 50, color: 'rgba(14, 165, 233, 0.2)', blur: 30, opacity: 0.35, duration: 15 },
    ];

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const shapeElements = container.querySelectorAll('.floating-shape');

        shapeElements.forEach((shape, index) => {
            const shapeData = shapes[index];

            // Random floating animation
            gsap.to(shape, {
                y: `+=${Math.random() * 100 - 50}`,
                x: `+=${Math.random() * 80 - 40}`,
                rotation: Math.random() * 360,
                duration: shapeData.duration,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
            });
        });

        return () => {
            gsap.killTweensOf(shapeElements);
        };
    }, []);

    const getShapeSVG = (type: string, size: number, color: string) => {
        switch (type) {
            case 'square':
                return (
                    <div
                        style={{
                            width: size,
                            height: size,
                            background: color,
                            borderRadius: '20%',
                            transform: 'rotate(45deg)'
                        }}
                    />
                );
            case 'triangle':
                return (
                    <div
                        style={{
                            width: 0,
                            height: 0,
                            borderLeft: `${size / 2}px solid transparent`,
                            borderRight: `${size / 2}px solid transparent`,
                            borderBottom: `${size}px solid ${color}`
                        }}
                    />
                );
            case 'hexagon':
                return (
                    <svg width={size} height={size} viewBox="0 0 100 100">
                        <polygon
                            points="50,2 95,25 95,75 50,98 5,75 5,25"
                            fill={color}
                        />
                    </svg>
                );
            default:
                return (
                    <div
                        style={{
                            width: size,
                            height: size,
                            background: color,
                            borderRadius: '50%'
                        }}
                    />
                );
        }
    };

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 pointer-events-none overflow-hidden z-0"
            aria-hidden="true"
        >
            {shapes.map((shape) => (
                <div
                    key={shape.id}
                    className="floating-shape absolute"
                    style={{
                        left: `${shape.x}%`,
                        top: `${shape.y}%`,
                        filter: `blur(${shape.blur}px)`,
                        opacity: shape.opacity,
                        transform: 'translate(-50%, -50%)'
                    }}
                >
                    {getShapeSVG(shape.type, shape.size, shape.color)}
                </div>
            ))}

            {/* Grid pattern overlay */}
            <div
                className="absolute inset-0 opacity-5"
                style={{
                    backgroundImage: `
            linear-gradient(rgba(14, 165, 233, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(14, 165, 233, 0.1) 1px, transparent 1px)
          `,
                    backgroundSize: '50px 50px'
                }}
            />

            {/* Gradient overlays */}
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-transparent to-slate-900/90" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/50 via-transparent to-slate-900/50" />
        </div>
    );
}
