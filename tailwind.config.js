/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    safelist: [
        // Dynamic color classes used in ProjectGallery and SkillsSection
        ...['sky', 'purple', 'emerald', 'amber', 'rose', 'cyan', 'blue', 'indigo', 'orange', 'pink'].flatMap(color => [
            `bg-${color}-500`,
            `bg-${color}-400`,
            `hover:bg-${color}-400`,
            `text-${color}-400`,
            `text-${color}-400/20`,
            `text-${color}-400/40`,
            `text-${color}-500`,
            `shadow-${color}-500/20`,
            `border-${color}-500/30`,
        ]),
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Space Grotesk', 'system-ui', 'sans-serif'],
            },
            colors: {
                primary: {
                    50: '#eff6ff',
                    100: '#dbeafe',
                    200: '#bfdbfe',
                    300: '#93c5fd',
                    400: '#60a5fa',
                    500: '#3b82f6',
                    600: '#2563eb',
                    700: '#1d4ed8',
                    800: '#1e40af',
                    900: '#1e3a8a',
                },
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'bounce-slow': 'bounce 3s infinite',
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
            },
        },
    },
    plugins: [],
}
