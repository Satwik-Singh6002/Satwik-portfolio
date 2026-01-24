import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Menu, X, LogOut, LayoutDashboard } from 'lucide-react'

interface NavLink {
    name: string
    path: string
}

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState<boolean>(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false)
    const { profile, logout, isAuthenticated } = useAuth()
    const location = useLocation()

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const navLinks: NavLink[] = [
        { name: 'Home', path: '/' },
        { name: 'Loans', path: '/loans' },
        { name: 'About Us', path: '/about' },
        { name: 'Contact', path: '/contact' },
    ]

    const isActive = (path: string): boolean => location.pathname === path

    const handleLogout = async () => {
        await logout()
    }

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container navbar-container">
                <Link to="/" className="navbar-logo">
                    <div className="navbar-logo-icon">RD</div>
                    <span>R.D. Fin Enterprises</span>
                </Link>

                <ul className="navbar-nav">
                    {navLinks.map((link) => (
                        <li key={link.path}>
                            <Link
                                to={link.path}
                                className={`navbar-link ${isActive(link.path) ? 'active' : ''}`}
                            >
                                {link.name}
                            </Link>
                        </li>
                    ))}
                </ul>

                <div className="navbar-actions">
                    {isAuthenticated ? (
                        <>
                            <Link to="/dashboard" className="btn btn-secondary btn-sm">
                                <LayoutDashboard size={18} />
                                Dashboard
                            </Link>
                            <button onClick={handleLogout} className="btn btn-outline btn-sm">
                                <LogOut size={18} />
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="btn btn-secondary btn-sm">
                                Login
                            </Link>
                            <Link to="/apply" className="btn btn-primary btn-sm">
                                Apply Now
                            </Link>
                        </>
                    )}
                </div>

                <button
                    className="mobile-menu-btn"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="mobile-menu" style={{
                    position: 'absolute',
                    top: '80px',
                    left: 0,
                    right: 0,
                    background: 'white',
                    padding: 'var(--spacing-6)',
                    boxShadow: 'var(--shadow-lg)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--spacing-4)'
                }}>
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className="navbar-link"
                            onClick={() => setIsMobileMenuOpen(false)}
                            style={{ padding: 'var(--spacing-3) 0' }}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <hr style={{ border: 'none', borderTop: '1px solid var(--neutral-200)', margin: 'var(--spacing-2) 0' }} />
                    {isAuthenticated ? (
                        <>
                            <Link to="/dashboard" className="btn btn-secondary" onClick={() => setIsMobileMenuOpen(false)}>
                                Dashboard
                            </Link>
                            <button onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }} className="btn btn-outline">
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="btn btn-secondary" onClick={() => setIsMobileMenuOpen(false)}>
                                Login
                            </Link>
                            <Link to="/apply" className="btn btn-primary" onClick={() => setIsMobileMenuOpen(false)}>
                                Apply Now
                            </Link>
                        </>
                    )}
                </div>
            )}
        </nav>
    )
}

export default Navbar
