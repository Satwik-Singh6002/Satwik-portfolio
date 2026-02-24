import { useState, useEffect } from 'react';
import clsx from 'clsx';
import { Sun, Moon, Menu, X } from 'lucide-react';

const navLinks = [
    { href: '#hero', label: 'Home' },
    { href: '#projects', label: 'Projects' },
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#contact', label: 'Contact' },
];

interface NavbarProps {
    theme: 'light' | 'dark';
    setTheme: (theme: 'light' | 'dark') => void;
}

export default function Navbar({ theme, setTheme }: NavbarProps) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('hero');
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
            const sections = navLinks.map(link => link.href.slice(1));
            // Reverse to find the last (most relevant) section
            const currentSection = [...sections].reverse().find(section => {
                const el = document.getElementById(section);
                return el && el.getBoundingClientRect().top <= 150;
            });
            if (currentSection) {
                setActiveSection(currentSection);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (e: React.MouseEvent, href: string) => {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target instanceof HTMLElement) {
            window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
        }
        setMobileOpen(false);
    };

    return (
        <header className={clsx(
            'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 sm:px-6 lg:px-8',
            isScrolled ? 'glass-dark py-3 shadow-lg' : 'bg-transparent py-5'
        )}>
            <nav className="max-w-7xl mx-auto flex items-center justify-between">
                <a
                    href="#hero"
                    onClick={(e) => handleNavClick(e, '#hero')}
                    className="font-display font-bold text-2xl gradient-text"
                >
                    SATWIK<span className="text-sky-400">.</span>
                </a>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map(link => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={(e) => handleNavClick(e, link.href)}
                            className={clsx(
                                'relative font-medium transition-colors text-sm uppercase tracking-wider',
                                activeSection === link.href.slice(1) ? 'text-sky-400' : 'text-slate-300 hover:text-white'
                            )}
                        >
                            {link.label}
                            {activeSection === link.href.slice(1) && (
                                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-sky-400 to-purple-500 rounded-full" />
                            )}
                        </a>
                    ))}
                </div>

                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                        className="p-2 rounded-lg glass hover:bg-white/10 transition-all"
                        aria-label="Toggle theme"
                    >
                        {theme === 'dark' ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5 text-blue-400" />}
                    </button>
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="md:hidden p-2 rounded-lg glass"
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </nav>

            {/* Mobile menu */}
            <div className={clsx(
                'md:hidden absolute top-full left-0 right-0 glass-dark border-t border-white/10 transition-all duration-300 overflow-hidden',
                mobileOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
            )}>
                <div className="p-4 space-y-2">
                    {navLinks.map(link => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={(e) => handleNavClick(e, link.href)}
                            className={clsx(
                                "block py-3 px-4 rounded-lg transition-colors",
                                activeSection === link.href.slice(1) ? "bg-sky-500/10 text-sky-400" : "text-slate-300 hover:bg-white/5 hover:text-white"
                            )}
                        >
                            {link.label}
                        </a>
                    ))}
                </div>
            </div>
        </header>
    );
}
