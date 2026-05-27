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
        title: 'ADHIKAR',
        description: 'A digital legal aid and rights advocacy platform designed to raise awareness, provide resources, and promote justice for all.',
        tags: ['react', 'tailwind', 'supabase', 'advocacy'],
        image: '/adhikar.png',
        demo: 'https://github.com/Satwik-Singh6002',
        repo: 'https://github.com/Satwik-Singh6002',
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
        title: 'Smarty',
        description: 'An advanced multimodal AI assistant combining Gemini Live audio, face authentication, hand gesture control, and parametric 3D CAD generation.',
        tags: ['electron', 'react', 'python', 'gemini'],
        image: '/jarvis.png',
        demo: 'https://github.com/Satwik-Singh6002',
        repo: 'https://github.com/Satwik-Singh6002',
        color: 'amber'
    }
];
