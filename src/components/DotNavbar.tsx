import { useState, useEffect, useCallback } from 'react';

interface DotNavbarProps {
    theme: 'light' | 'dark';
    setTheme: (theme: 'light' | 'dark') => void;
}

const navItems = [
    { id: 'hero', label: 'Home', icon: '🏠' },
    { id: 'projects', label: 'Projects', icon: '💼' },
    { id: 'about', label: 'About', icon: '👤' },
    { id: 'skills', label: 'Skills', icon: '⚡' },
    { id: 'contact', label: 'Contact', icon: '✉️' },
];

export default function DotNavbar({ theme, setTheme }: DotNavbarProps) {
    const [activeSection, setActiveSection] = useState('hero');

    // Scroll spy - detect which section is currently in view (throttled for performance)
    useEffect(() => {
        let ticking = false;
        const handleScroll = () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(() => {
                const sections = navItems.map((item) => {
                    const element = document.getElementById(item.id);
                    if (element) {
                        const rect = element.getBoundingClientRect();
                        return {
                            id: item.id,
                            top: rect.top,
                            bottom: rect.bottom,
                        };
                    }
                    return null;
                }).filter(Boolean);

                const viewportHeight = window.innerHeight;
                const current = sections.find(
                    (section) =>
                        section && section.top <= viewportHeight / 2 && section.bottom >= viewportHeight / 2
                );

                if (current) {
                    setActiveSection(current.id);
                }
                ticking = false;
            });
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Initial check
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = useCallback((sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    }, []);

    const toggleTheme = useCallback(() => {
        const newTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
    }, [theme, setTheme]);

    const isDark = theme === 'dark';

    return (
        <>
            {/* Navbar Styles */}
            <style>{`
        .dot-navbar {
          position: fixed;
          right: 24px;
          top: 50%;
          transform: translateY(-50%);
          z-index: 1000;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 20px;
          padding: 16px 12px;
          border-radius: 24px;
          backdrop-filter: blur(12px);
          background: ${isDark ? 'rgba(15, 23, 42, 0.7)' : 'rgba(255, 255, 255, 0.7)'};
          border: 1px solid ${isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'};
          box-shadow: ${isDark
                    ? '0 8px 32px rgba(0, 0, 0, 0.4)'
                    : '0 8px 32px rgba(0, 0, 0, 0.1)'};
        }

        .dot-nav-item {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: ${isDark ? 'rgba(148, 163, 184, 0.6)' : 'rgba(100, 116, 139, 0.5)'};
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          flex-shrink: 0;
        }

        .dot::before {
          content: '';
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          background: transparent;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .dot-nav-item:hover .dot {
          width: 14px;
          height: 14px;
          background: ${isDark ? '#60a5fa' : '#3b82f6'};
          box-shadow: 0 0 20px ${isDark ? 'rgba(96, 165, 250, 0.5)' : 'rgba(59, 130, 246, 0.4)'};
        }

        .dot-nav-item.active .dot {
          width: 14px; 
          height: 14px;
          background: linear-gradient(135deg, #60a5fa 0%, #a855f7 100%);
          box-shadow: 0 0 24px rgba(96, 165, 250, 0.6), 0 0 48px rgba(168, 85, 247, 0.3);
        }

        .dot-nav-item.active .dot::before {
          background: ${isDark ? 'rgba(96, 165, 250, 0.15)' : 'rgba(59, 130, 246, 0.1)'};
        }

        .dot-label {
          position: absolute;
          right: 28px;
          padding: 8px 14px;
          border-radius: 12px;
          background: ${isDark ? 'rgba(30, 41, 59, 0.95)' : 'rgba(255, 255, 255, 0.95)'};
          color: ${isDark ? '#e2e8f0' : '#1e293b'};
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.5px;
          white-space: nowrap;
          opacity: 0;
          transform: translateX(10px);
          pointer-events: none;
          transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: ${isDark
                    ? '0 4px 16px rgba(0, 0, 0, 0.3)'
                    : '0 4px 16px rgba(0, 0, 0, 0.1)'};
          border: 1px solid ${isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.05)'};
        }

        .dot-label::after {
          content: '';
          position: absolute;
          right: -6px;
          top: 50%;
          transform: translateY(-50%) rotate(45deg);
          width: 12px;
          height: 12px;
          background: ${isDark ? 'rgba(30, 41, 59, 0.95)' : 'rgba(255, 255, 255, 0.95)'};
          border-right: 1px solid ${isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.05)'};
          border-bottom: 1px solid ${isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.05)'};
        }

        .dot-nav-item:hover .dot-label {
          opacity: 1;
          transform: translateX(0);
        }

        /* Theme Toggle */
        .theme-toggle {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          background: ${isDark
                    ? 'linear-gradient(135deg, rgba(251, 191, 36, 0.15) 0%, rgba(245, 158, 11, 0.1) 100%)'
                    : 'linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(79, 70, 229, 0.1) 100%)'};
          border: 1px solid ${isDark ? 'rgba(251, 191, 36, 0.2)' : 'rgba(99, 102, 241, 0.2)'};
          margin-bottom: 8px;
        }

        .theme-toggle:hover {
          transform: scale(1.1) rotate(12deg);
          box-shadow: ${isDark
                    ? '0 0 20px rgba(251, 191, 36, 0.3)'
                    : '0 0 20px rgba(99, 102, 241, 0.3)'};
        }

        .theme-toggle svg {
          width: 20px;
          height: 20px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .sun-icon {
          color: #fbbf24;
        }

        .moon-icon {
          color: #818cf8;
        }

        /* Divider */
        .nav-divider {
          width: 24px;
          height: 1px;
          background: ${isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'};
          margin: 4px 0;
        }

        /* Mobile Responsive */
        @media (max-width: 1024px) {
          .dot-label {
            display: none;
          }
        }

        @media (max-width: 768px) {
          .dot-navbar {
            right: 12px;
            padding: 12px 10px;
            gap: 16px;
          }

          .dot {
            width: 10px;
            height: 10px;
          }

          .dot-nav-item.active .dot,
          .dot-nav-item:hover .dot {
            width: 12px;
            height: 12px;
          }

          .theme-toggle {
            width: 36px;
            height: 36px;
          }

          .theme-toggle svg {
            width: 18px;
            height: 18px;
          }
        }

        /* Bottom bar on very small screens */
        @media (max-width: 480px) {
          .dot-navbar {
            right: auto;
            left: 50%;
            top: auto;
            bottom: 16px;
            transform: translateX(-50%);
            flex-direction: row;
            padding: 10px 16px;
            gap: 12px;
            border-radius: 9999px;
          }

          .dot {
            width: 8px;
            height: 8px;
          }

          .dot-nav-item.active .dot,
          .dot-nav-item:hover .dot {
            width: 10px;
            height: 10px;
          }

          .theme-toggle {
            width: 32px;
            height: 32px;
          }

          .theme-toggle svg {
            width: 16px;
            height: 16px;
          }

          .nav-divider {
            width: 1px;
            height: 20px;
            margin: 0 4px;
          }

          .dot-label {
            display: none;
          }
        }
      `}</style>

            {/* Navbar Component */}
            <nav className="dot-navbar">
                {/* Theme Toggle */}
                <button
                    className="theme-toggle"
                    onClick={toggleTheme}
                    aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
                >
                    {isDark ? (
                        <svg className="sun-icon" fill="currentColor" viewBox="0 0 20 20">
                            <path
                                fillRule="evenodd"
                                d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                                clipRule="evenodd"
                            />
                        </svg>
                    ) : (
                        <svg className="moon-icon" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                        </svg>
                    )}
                </button>

                {/* Divider */}
                <div className="nav-divider" />

                {/* Navigation Items */}
                {navItems.map((item) => (
                    <div
                        key={item.id}
                        className={`dot-nav-item ${activeSection === item.id ? 'active' : ''}`}
                        onClick={() => handleNavClick(item.id)}
                        role="button"
                        tabIndex={0}
                        aria-label={`Navigate to ${item.label}`}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                handleNavClick(item.id);
                            }
                        }}
                    >
                        <span className="dot-label">{item.label}</span>
                        <span className="dot" />
                    </div>
                ))}
            </nav>
        </>
    );
}
