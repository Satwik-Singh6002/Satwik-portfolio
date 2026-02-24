import { useEffect, useRef } from 'react';

export default function CursorFollower() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particles = useRef<{ x: number; y: number; age: number; color: string }[]>([]);
    const mouse = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', resize);
        resize();

        const colors = ['#0ea5e9', '#8b5cf6', '#06b6d4', '#10b981', '#f43f5e'];
        const onMouseMove = (e: MouseEvent) => {
            mouse.current = { x: e.clientX, y: e.clientY };
            const color = colors[Math.floor(Math.random() * colors.length)];
            particles.current.push({ x: e.clientX, y: e.clientY, age: 0, color });
        };
        window.addEventListener('mousemove', onMouseMove);

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Update particles
            particles.current = particles.current.filter(p => {
                p.age++;
                return p.age < 50; // lifetime
            });

            // Draw particles
            particles.current.forEach(p => {
                const alpha = 1 - p.age / 50;
                ctx.save();
                ctx.beginPath();
                ctx.arc(p.x, p.y, 4 * alpha, 0, Math.PI * 2);
                ctx.globalAlpha = alpha;
                ctx.fillStyle = p.color;
                ctx.fill();
                ctx.restore();
            });

            requestAnimationFrame(animate);
        };
        const animId = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', onMouseMove);
            cancelAnimationFrame(animId);
        };
    }, []);

    return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-[9999]" />;
}
