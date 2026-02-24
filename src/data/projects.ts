export type Project = {
    id: string;
    title: string;
    description: string;
    tags: string[];
    image?: string;
    demo?: string;
    repo?: string;
    color?: 'sky' | 'purple' | 'emerald' | 'amber' | 'rose' | 'cyan';
};

export const projects: Project[] = [
    {
        id: 'p1',
        title: 'Mapster',
        description: 'A sophisticated mapping application with interactive 3D visualizations and real-time data integration.',
        tags: ['react', 'r3f', 'three.js', 'typescript'],
        image: '/cosmos.png',
        demo: 'https://mapster-62700.web.app/',
        color: 'sky'
    },
    {
        id: 'p2',
        title: 'New Port',
        description: 'Modern portfolio with immersive 3D animations, particle effects, and smooth scroll interactions.',
        tags: ['react', 'tailwind', 'gsap'],
        image: '/profile.jpg',
        demo: 'https://satwik-portfolio-orpin.vercel.app/',
        color: 'purple'
    },
    {
        id: 'p5',
        title: 'Paws & Care Haven',
        description: 'Animal welfare platform with 3D animations, donation system, and admin dashboard.',
        tags: ['react', 'supabase', 'tailwind', 'three.js'],
        image: '/paws.png',
        demo: 'https://paws-care-haven.vercel.app/',
        color: 'emerald'
    },
    {
        id: 'p6',
        title: 'JARVIS AI Assistant',
        description: 'Voice-controlled AI assistant with natural language processing and task automation.',
        tags: ['python', 'javascript', 'ai'],
        image: '/jarvis.png',
        demo: 'https://github.com/Satwik-Singh6002',
        repo: 'https://github.com/Satwik-Singh6002',
        color: 'amber'
    }
];
