import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Stars, Html } from '@react-three/drei';
import * as THREE from 'three';

// Floating geometric mesh component
function FloatingMesh({
    position,
    color = '#60a5fa',
    geometry = 'icosahedron',
    size = 1
}: {
    position: [number, number, number];
    color?: string;
    geometry?: 'icosahedron' | 'octahedron' | 'torus' | 'torusKnot';
    size?: number;
}) {
    const meshRef = useRef<THREE.Mesh>(null!);

    useFrame((_state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += delta * 0.1;
            meshRef.current.rotation.y += delta * 0.15;
        }
    });

    const renderGeometry = () => {
        switch (geometry) {
            case 'octahedron':
                return <octahedronGeometry args={[size, 0]} />;
            case 'torus':
                return <torusGeometry args={[size, size * 0.4, 16, 32]} />;
            case 'torusKnot':
                return <torusKnotGeometry args={[size * 0.7, size * 0.25, 100, 16]} />;
            default:
                return <icosahedronGeometry args={[size, 1]} />;
        }
    };

    return (
        <Float
            speed={1.5}
            rotationIntensity={0.5}
            floatIntensity={1}
        >
            <mesh ref={meshRef} position={position}>
                {renderGeometry()}
                <meshStandardMaterial
                    color={color}
                    metalness={0.8}
                    roughness={0.2}
                    transparent
                    opacity={0.7}
                    wireframe
                />
            </mesh>
        </Float>
    );
}

// Particle system
function Particles({ count = 200 }: { count?: number }) {
    const particlesRef = useRef<THREE.Points>(null!);

    const positions = React.useMemo(() => {
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count * 3; i += 3) {
            pos[i] = (Math.random() - 0.5) * 30;
            pos[i + 1] = (Math.random() - 0.5) * 30;
            pos[i + 2] = (Math.random() - 0.5) * 30;
        }
        return pos;
    }, [count]);

    useFrame((_state, delta) => {
        if (particlesRef.current) {
            particlesRef.current.rotation.y += delta * 0.02;
        }
    });

    return (
        <points ref={particlesRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={positions.length / 3}
                    array={positions}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                color="#60a5fa"
                size={0.05}
                transparent
                opacity={0.6}
                sizeAttenuation
            />
        </points>
    );
}

// Mouse parallax effect
function CameraRig() {
    const { camera } = useThree();
    const mousePosition = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mousePosition.current = {
                x: (e.clientX / window.innerWidth - 0.5) * 2,
                y: (e.clientY / window.innerHeight - 0.5) * 2
            };
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    useFrame(() => {
        camera.position.x += (mousePosition.current.x * 0.5 - camera.position.x) * 0.05;
        camera.position.y += (-mousePosition.current.y * 0.5 - camera.position.y) * 0.05;
        camera.lookAt(0, 0, 0);
    });

    return null;
}

// Loading fallback
function LoadingFallback() {
    return (
        <Html center>
            <div className="text-white text-xl font-display animate-pulse">
                Loading 3D Scene...
            </div>
        </Html>
    );
}

// Main 3D Hero Component
export default function ThreeDHero() {
    const [isMobile, setIsMobile] = useState(false);
    const [reducedMotion, setReducedMotion] = useState(false);
    const [highQuality, setHighQuality] = useState(false);
    const [dpr, setDpr] = useState(1 as number | [number, number]);

    useEffect(() => {
        // Check for mobile
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);

        // Check for reduced motion preference
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        setReducedMotion(mediaQuery.matches);
        const handleChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
        mediaQuery.addEventListener('change', handleChange);

        return () => {
            window.removeEventListener('resize', checkMobile);
            mediaQuery.removeEventListener('change', handleChange);
        };
    }, []);

    // Increase quality on first user interaction to avoid heavy initial work
    useEffect(() => {
        if (reducedMotion) return;
        const onFirstInteraction = () => {
            setHighQuality(true);
            setDpr(Math.min(window.devicePixelRatio || 1, 2));
            window.removeEventListener('pointermove', onFirstInteraction);
            window.removeEventListener('click', onFirstInteraction);
        };
        window.addEventListener('pointermove', onFirstInteraction, { once: true });
        window.addEventListener('click', onFirstInteraction, { once: true });
        // Also raise quality after a short idle timeout as a fallback
        const t = window.setTimeout(() => onFirstInteraction(), 3000);
        return () => {
            clearTimeout(t);
            window.removeEventListener('pointermove', onFirstInteraction);
            window.removeEventListener('click', onFirstInteraction);
        };
    }, [reducedMotion]);

    if (reducedMotion) {
        // Static fallback for users who prefer reduced motion
        return (
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900/30 to-slate-900" />
        );
    }

    return (
        <Canvas
            camera={{ position: [0, 0, 8], fov: 50 }}
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
            dpr={dpr}
        >
            {/* Dark gradient background */}
            <color attach="background" args={['#0f172a']} />

            {/* Ambient lighting */}
            <ambientLight intensity={0.4} />
            <directionalLight position={[5, 5, 5]} intensity={0.8} color="#60a5fa" />
            <pointLight position={[-5, -5, 5]} intensity={0.5} color="#7c3aed" />
            <pointLight position={[0, 5, -5]} intensity={0.3} color="#06b6d4" />

            <Suspense fallback={<LoadingFallback />}>
                {/* Star field background */}
                <Stars
                    radius={100}
                    depth={50}
                    count={highQuality ? (isMobile ? 1000 : 3000) : (isMobile ? 400 : 800)}
                    factor={4}
                    saturation={0}
                    fade
                    speed={1}
                />

                {/* Floating geometric shapes */}
                <FloatingMesh position={[-3, 1.5, -2]} color="#60a5fa" geometry="icosahedron" size={1.2} />
                <FloatingMesh position={[3, -1, -1]} color="#7c3aed" geometry="octahedron" size={1} />
                <FloatingMesh position={[0, 2.5, -3]} color="#06b6d4" geometry="torus" size={0.8} />

                {!isMobile && (
                    <>
                        <FloatingMesh position={[-4, -2, -4]} color="#f43f5e" geometry="torusKnot" size={0.6} />
                        <FloatingMesh position={[4.5, 1, -3]} color="#10b981" geometry="icosahedron" size={0.7} />
                        <Particles count={highQuality ? 300 : 60} />
                    </>
                )}

                {/* Mouse parallax camera rig */}
                {!isMobile && <CameraRig />}
            </Suspense>
        </Canvas>
    );
}
