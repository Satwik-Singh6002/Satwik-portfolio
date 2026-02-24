import { useRef, useEffect, useState, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Stars, Html } from '@react-three/drei';
import * as THREE from 'three';
import { gsap } from 'gsap';
import TypingText from './TypingText';
import { ArrowRight, Code2, Sparkles, Target, Crown, Star } from 'lucide-react';

// Floating geometric shape component
function FloatingMesh({ position, color, geometry = 'icosahedron', size = 1 }: { position: [number, number, number], color: string, geometry?: string, size?: number }) {
    const meshRef = useRef<THREE.Mesh>(null!);
    useFrame((_, delta) => {
        meshRef.current.rotation.x += delta * 0.1;
        meshRef.current.rotation.y += delta * 0.15;
    });
    return (
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
            <mesh ref={meshRef} position={position}>
                {geometry === 'octahedron' && <octahedronGeometry args={[size, 0]} />}
                {geometry === 'torus' && <torusGeometry args={[size, size * 0.4, 16, 32]} />}
                {geometry === 'torusKnot' && <torusKnotGeometry args={[size * 0.7, size * 0.25, 100, 16]} />}
                {geometry === 'icosahedron' && <icosahedronGeometry args={[size, 1]} />}
                <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} transparent opacity={0.7} wireframe />
            </mesh>
        </Float>
    );
}

// Particles
function Particles({ count = 200 }) {
    const particlesRef = useRef<THREE.Points>(null!);
    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count * 3; i += 3) {
            pos[i] = (Math.random() - 0.5) * 30;
            pos[i + 1] = (Math.random() - 0.5) * 30;
            pos[i + 2] = (Math.random() - 0.5) * 30;
        }
        return pos;
    }, [count]);
    useFrame((_, delta) => {
        particlesRef.current.rotation.y += delta * 0.02;
    });
    return (
        <points ref={particlesRef}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
            </bufferGeometry>
            <pointsMaterial color="#60a5fa" size={0.05} transparent opacity={0.6} sizeAttenuation />
        </points>
    );
}

// Camera mouse parallax
function CameraRig() {
    const { camera } = useThree();
    const mouse = useRef({ x: 0, y: 0 });
    useEffect(() => {
        const handleMove = (e: MouseEvent) => {
            mouse.current = { x: (e.clientX / window.innerWidth - 0.5) * 2, y: (e.clientY / window.innerHeight - 0.5) * 2 };
        };
        window.addEventListener('mousemove', handleMove);
        return () => window.removeEventListener('mousemove', handleMove);
    }, []);
    useFrame(() => {
        camera.position.x += (mouse.current.x * 0.5 - camera.position.x) * 0.05;
        camera.position.y += (-mouse.current.y * 0.5 - camera.position.y) * 0.05;
        camera.lookAt(0, 0, 0);
    });
    return null;
}

export default function Hero() {
    const [isMobile, setIsMobile] = useState(false);
    const [reducedMotion, setReducedMotion] = useState(false);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        setReducedMotion(mediaQuery.matches);
        const handleChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
        mediaQuery.addEventListener('change', handleChange);
        return () => {
            window.removeEventListener('resize', checkMobile);
            mediaQuery.removeEventListener('change', handleChange);
        };
    }, []);

    // Entrance animation for content
    useEffect(() => {
        if (contentRef.current) {
            gsap.fromTo(contentRef.current.children,
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out' }
            );
        }
    }, []);

    const scrollToProjects = () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    const scrollToContact = () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });

    if (reducedMotion) {
        return (
            <section id="hero" className="relative w-full min-h-screen flex items-center justify-center bg-slate-950">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900/30 to-slate-900" />
                <div className="relative z-10 text-center">
                    <h1 className="text-5xl font-bold text-white mb-4">SATWIK SINGH</h1>
                    <p className="text-xl text-blue-300">3D Web Designer & Developer</p>
                </div>
            </section>
        );
    }

    return (
        <section id="hero" className="relative w-full min-h-screen overflow-hidden">
            {/* 3D Background */}
            <div className="absolute inset-0 z-0">
                <Canvas camera={{ position: [0, 0, 8], fov: 50 }} dpr={isMobile ? 1 : Math.min(window.devicePixelRatio, 2)}>
                    <color attach="background" args={['#0f172a']} />
                    <ambientLight intensity={0.4} />
                    <directionalLight position={[5, 5, 5]} intensity={0.8} color="#60a5fa" />
                    <pointLight position={[-5, -5, 5]} intensity={0.5} color="#7c3aed" />
                    <pointLight position={[0, 5, -5]} intensity={0.3} color="#06b6d4" />
                    <Suspense fallback={<Html center className="text-white">Loading 3D...</Html>}>
                        <Stars radius={100} depth={50} count={isMobile ? 1000 : 3000} factor={4} saturation={0} fade speed={1} />
                        <FloatingMesh position={[-3, 1.5, -2]} color="#60a5fa" geometry="icosahedron" size={1.2} />
                        <FloatingMesh position={[3, -1, -1]} color="#7c3aed" geometry="octahedron" size={1} />
                        <FloatingMesh position={[0, 2.5, -3]} color="#06b6d4" geometry="torus" size={0.8} />
                        {!isMobile && (
                            <>
                                <FloatingMesh position={[-4, -2, -4]} color="#f43f5e" geometry="torusKnot" size={0.6} />
                                <FloatingMesh position={[4.5, 1, -3]} color="#10b981" geometry="icosahedron" size={0.7} />
                                <Particles count={300} />
                                <CameraRig />
                            </>
                        )}
                    </Suspense>
                </Canvas>
            </div>

            {/* Content Overlay */}
            <div ref={contentRef} className="absolute inset-0 z-10 flex items-center justify-center py-20">
                <div className="max-w-[var(--max-width)] mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        {/* Left Column */}
                        <div className="space-y-6 pointer-events-auto">
                            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 backdrop-blur-md">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute h-full w-full rounded-full bg-emerald-400 opacity-75" />
                                    <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
                                </span>
                                <span className="text-sm font-medium text-emerald-300">Available for Opportunities</span>
                            </div>

                            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
                                <span className="block text-white drop-shadow-lg">SATWIK SINGH</span>
                            </h1>

                            <div className="flex items-center gap-3 justify-center md:justify-start">
                                <div className="h-1 w-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full" />
                                <TypingText
                                    texts={['3D Web Designer', 'Full Stack Developer', 'Creative Coder', 'UI/UX Enthusiast']}
                                    className="text-2xl sm:text-3xl lg:text-4xl font-semibold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent"
                                />
                            </div>

                            <p className="max-w-xl mx-auto md:mx-0 text-base sm:text-lg text-blue-200/80 leading-relaxed">
                                Crafting digital experiences with code, creativity & 3D magic. Building responsive, interactive web applications that leave a lasting impression.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                                <button onClick={scrollToProjects} className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-blue-600 px-8 py-4 text-sm font-semibold text-white transition-all hover:scale-[1.03] hover:shadow-lg hover:shadow-purple-500/30 active:scale-[0.98]">
                                    <Code2 className="w-4 h-4" />
                                    View Projects
                                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                </button>
                                <button onClick={scrollToContact} className="group inline-flex items-center justify-center gap-2 rounded-full border border-blue-400/40 bg-blue-500/10 px-8 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-blue-500/20 hover:border-blue-400/60 hover:scale-[1.03]">
                                    <Sparkles className="w-4 h-4" />
                                    Contact Me
                                </button>
                            </div>

                            <div className="flex flex-wrap gap-8 pt-4 justify-center md:justify-start">
                                <div><span className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">50+</span><span className="text-xs uppercase tracking-wider text-blue-300/60 block">Projects</span></div>
                                <div><span className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">4</span><span className="text-xs uppercase tracking-wider text-blue-300/60 block">Certifications</span></div>
                                <div><span className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">100+</span><span className="text-xs uppercase tracking-wider text-blue-300/60 block">Chess Games</span></div>
                            </div>
                        </div>

                        {/* Right Column - 3D Stats Card */}
                        <div className="hidden lg:block pointer-events-auto">
                            <div className="relative overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-blue-900/30 to-purple-900/30 p-8 backdrop-blur-xl shadow-2xl">
                                <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />
                                <div className="absolute bottom-0 left-0 -ml-16 -mb-16 h-48 w-48 rounded-full bg-purple-500/20 blur-3xl" />
                                <div className="relative z-10">
                                    <div className="flex items-center gap-4 mb-8">
                                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/30 to-purple-500/30 ring-1 ring-blue-400/30 backdrop-blur-sm">
                                            <Target className="h-7 w-7 text-blue-300" />
                                        </div>
                                        <div>
                                            <div className="text-4xl font-bold text-white">50+</div>
                                            <div className="text-sm text-blue-300/80">Projects Completed</div>
                                        </div>
                                    </div>
                                    <div className="space-y-3 mb-8">
                                        <div className="flex justify-between text-sm"><span className="text-blue-300/80">Success Rate</span><span className="text-white font-medium">98%</span></div>
                                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-blue-900/50"><div className="h-full w-[98%] rounded-full bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 animate-shimmer" /></div>
                                    </div>
                                    <div className="h-px w-full bg-gradient-to-r from-transparent via-blue-400/30 to-transparent mb-6" />
                                    <div className="grid grid-cols-3 gap-4 text-center">
                                        <div><span className="text-xl font-bold text-white">3+</span><span className="text-[10px] uppercase tracking-wider text-blue-300/70 block">Years Exp</span></div>
                                        <div><span className="text-xl font-bold text-white">24/7</span><span className="text-[10px] uppercase tracking-wider text-blue-300/70 block">Dedicated</span></div>
                                        <div><span className="text-xl font-bold text-white">100%</span><span className="text-[10px] uppercase tracking-wider text-blue-300/70 block">Quality</span></div>
                                    </div>
                                    <div className="mt-8 flex flex-wrap gap-2">
                                        <div className="inline-flex items-center gap-1.5 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1.5 text-[10px] font-medium text-green-300"><span className="relative flex h-2 w-2"><span className="animate-ping absolute h-full w-full rounded-full bg-green-400 opacity-75" /><span className="relative h-2 w-2 rounded-full bg-green-500" /></span>AVAILABLE</div>
                                        <div className="inline-flex items-center gap-1.5 rounded-full border border-yellow-500/30 bg-yellow-500/10 px-3 py-1.5 text-[10px] font-medium text-yellow-300"><Crown className="w-3 h-3 text-yellow-400" />FULL-STACK</div>
                                        <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1.5 text-[10px] font-medium text-purple-300"><Star className="w-3 h-3 text-purple-400 fill-purple-400" />3D DESIGN</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
