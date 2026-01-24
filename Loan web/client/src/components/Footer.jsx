import { Link } from 'react-router-dom';
import {
    Facebook,
    Twitter,
    Linkedin,
    Instagram,
    Mail,
    Phone,
    MapPin,
    ArrowRight
} from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { name: 'Personal Loan', path: '/loans#personal' },
        { name: 'Business Loan', path: '/loans#business' },
        { name: 'Home Loan', path: '/loans#home' },
        { name: 'Education Loan', path: '/loans#education' },
        { name: 'EMI Calculator', path: '/#calculator' },
    ];

    const companyLinks = [
        { name: 'About Us', path: '/about' },
        { name: 'Careers', path: '/careers' },
        { name: 'Blog', path: '/blog' },
        { name: 'Partner With Us', path: '/partners' },
        { name: 'Contact', path: '/contact' },
    ];

    const legalLinks = [
        { name: 'Privacy Policy', path: '/privacy' },
        { name: 'Terms & Conditions', path: '/terms' },
        { name: 'Grievance Redressal', path: '/grievance' },
        { name: 'Fair Practices Code', path: '/fair-practices' },
    ];

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    {/* Brand Section */}
                    <div className="footer-brand">
                        <div className="footer-logo">
                            <div className="footer-logo-icon">RD</div>
                            <span className="footer-logo-text">R.D. Fin Enterprises</span>
                        </div>
                        <p>
                            Your trusted partner for all financial needs. We provide quick,
                            hassle-free loans with competitive interest rates and transparent
                            processes. Empowering dreams since our inception.
                        </p>
                        <p className="footer-founder">
                            Founded by <strong>Gyanendra Narayan Singh</strong>
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="footer-title">Quick Links</h4>
                        <ul className="footer-links">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link to={link.path}>
                                        <ArrowRight size={14} style={{ marginRight: '8px' }} />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="footer-title">Company</h4>
                        <ul className="footer-links">
                            {companyLinks.map((link) => (
                                <li key={link.name}>
                                    <Link to={link.path}>
                                        <ArrowRight size={14} style={{ marginRight: '8px' }} />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="footer-title">Contact Us</h4>
                        <ul className="footer-contact">
                            <li>
                                <Phone size={18} />
                                <div>
                                    <strong>Toll Free</strong><br />
                                    1800-XXX-XXXX
                                </div>
                            </li>
                            <li>
                                <Mail size={18} />
                                <div>
                                    <a href="mailto:contact@rdfinent.com">contact@rdfinent.com</a><br />
                                    <a href="mailto:support@rdfinent.com">support@rdfinent.com</a>
                                </div>
                            </li>
                            <li>
                                <MapPin size={18} />
                                <div>
                                    R.D. Fin Enterprises<br />
                                    Financial District, Mumbai<br />
                                    Maharashtra, India
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="footer-bottom">
                    <p>&copy; {currentYear} R.D. Fin Enterprises. All rights reserved.</p>
                    <div className="footer-social">
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                            <Facebook size={20} />
                        </a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                            <Twitter size={20} />
                        </a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                            <Linkedin size={20} />
                        </a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                            <Instagram size={20} />
                        </a>
                    </div>
                </div>

                {/* Disclaimer */}
                <div className="footer-disclaimer">
                    <p>
                        <strong>Disclaimer:</strong> R.D. Fin Enterprises is a financial services company.
                        All loans are subject to eligibility criteria and approval. Interest rates,
                        processing fees, and other charges are subject to change without prior notice.
                        Please read all terms and conditions carefully before applying. By using our
                        services, you agree to our terms of service and privacy policy.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
