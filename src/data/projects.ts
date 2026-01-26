export type Project = {
    id: string;
    title: string;
    description: string;
    tags: string[];
    image?: string;
    demo?: string;
    repo?: string;
};

export const projects: Project[] = [
    {
        id: 'p1',
        title: 'Interactive 3D Landing',
        description: 'A lightweight 3D hero built with R3F and Drei, featuring animated floating objects and responsive design.',
        tags: ['react', 'r3f', 'three.js', 'typescript']
    },
    {
        id: 'p2',
        title: 'Portfolio Website',
        description: 'Modern portfolio with immersive 3D animations, particle effects, and smooth scroll interactions.',
        tags: ['react', 'tailwind', 'gsap']
    },
    {
        id: 'p3',
        title: 'E-Commerce Dashboard',
        description: 'Full-stack e-commerce frontend with product management, cart system, and responsive UI.',
        tags: ['react', 'typescript', 'tailwind']
    },
    {
        id: 'p4',
        title: 'Chess Game Platform',
        description: 'Interactive chess game with move validation, game history, and AI opponent integration.',
        tags: ['javascript', 'python', 'algorithms']
    },
    {
        id: 'p5',
        title: 'Paws & Care Haven',
        description: 'Animal welfare platform with 3D animations, donation system, and admin dashboard.',
        tags: ['react', 'supabase', 'tailwind', 'three.js']
    },
    {
        id: 'p6',
        title: 'JARVIS AI Assistant',
        description: 'Voice-controlled AI assistant with natural language processing and task automation.',
        tags: ['python', 'javascript', 'ai']
    }
];
