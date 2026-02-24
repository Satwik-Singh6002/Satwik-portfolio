import { memo } from 'react';
import { Linkedin, Mail, Github, ArrowUpRight, Heart, ExternalLink } from 'lucide-react';

const socialLinks = [
    {
        name: 'LinkedIn',
        href: 'https://www.linkedin.com/in/satwik-singh-38a44036a',
        icon: <Linkedin className="w-5 h-5" />,
        color: 'hover:text-blue-400',
        bg: 'hover:bg-blue-400/10'
    },
    {
        name: 'Email',
        href: 'mailto:im.satwik06@gmail.com',
        icon: <Mail className="w-5 h-5" />,
        color: 'hover:text-sky-400',
        bg: 'hover:bg-sky-400/10'
    },
    {
        name: 'GitHub',
        href: 'https://github.com/Satwik-Singh6002',
        icon: <Github className="w-5 h-5" />,
        color: 'hover:text-white',
        bg: 'hover:bg-white/10'
    }
];

const quickLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Projects', href: '#projects' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' }
];

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative mt-20 sm:mt-32 md:mt-40 border-t border-white/5 bg-slate-950 overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-sky-500/50 to-transparent" />
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-sky-500/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

            {/* Background Large Text */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] font-bold text-white/[0.01] select-none pointer-events-none whitespace-nowrap hidden lg:block italic leading-none">
                SATWIK SINGH
            </div>

            <div className="relative max-w-[var(--max-width)] mx-auto px-6 pt-16 pb-8">
                {/* Upper Footer: CTA & Logo */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-start">
                    <div>
                        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 tracking-tight">
                            Ready to bring your <br />
                            <span className="gradient-text">ideas to life?</span>
                        </h2>
                        <p className="text-slate-400 text-lg mb-8 max-w-md leading-relaxed">
                            I'm currently available for freelance projects and full-time opportunities. Let's create something exceptional together.
                        </p>
                        <a
                            href="mailto:im.satwik06@gmail.com"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-slate-950 font-bold hover:bg-sky-400 hover:text-white transition-all duration-300 group"
                        >
                            Start a Conversation
                            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </a>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
                        {/* Sitemap */}
                        <div className="space-y-4">
                            <h4 className="text-white font-bold text-sm uppercase tracking-widest">Sitemap</h4>
                            <ul className="space-y-2">
                                {quickLinks.map((link) => (
                                    <li key={link.name}>
                                        <a
                                            href={link.href}
                                            className="text-slate-500 hover:text-sky-400 text-sm transition-colors flex items-center gap-1 group"
                                        >
                                            <span className="w-0 group-hover:w-2 h-px bg-sky-400 transition-all duration-300"></span>
                                            {link.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact */}
                        <div className="space-y-4">
                            <h4 className="text-white font-bold text-sm uppercase tracking-widest">Connect</h4>
                            <ul className="space-y-2">
                                {socialLinks.map((social) => (
                                    <li key={social.name}>
                                        <a
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`text-slate-500 ${social.color} text-sm transition-colors flex items-center gap-2 group`}
                                        >
                                            <span className="p-1 rounded bg-white/5 group-hover:bg-current/10 transition-colors">
                                                {social.icon}
                                            </span>
                                            {social.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Location/Status */}
                        <div className="space-y-4 col-span-2 sm:col-span-1">
                            <h4 className="text-white font-bold text-sm uppercase tracking-widest">Status</h4>
                            <div className="space-y-3">
                                <div className="flex items-center gap-2 text-sm text-slate-500">
                                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                                    Open to Work
                                </div>
                                <div className="text-sm text-slate-500 leading-relaxed">
                                    Based in <br />
                                    <span className="text-slate-300 text-base font-medium">Jaipur, India</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="h-px w-full bg-gradient-to-r from-transparent via-white/5 to-transparent mb-8" />

                {/* Lower Footer */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-4">
                        <span className="text-xl font-display font-bold text-white tracking-tighter">
                            SATWIK<span className="text-sky-400">.</span>
                        </span>
                        <div className="h-4 w-px bg-white/10 hidden sm:block"></div>
                        <p className="text-slate-600 text-xs sm:text-sm">
                            © {currentYear} All rights reserved.
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/5 text-[10px] sm:text-xs text-slate-500">
                            Built with <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> & <span className="text-sky-400">React</span>
                        </div>
                        <a
                            href="https://github.com/Satwik-Singh6002"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-full bg-white/5 border border-white/5 text-slate-500 hover:text-white hover:border-white/20 transition-all group"
                            title="View Source"
                        >
                            <ExternalLink className="w-4 h-4" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default memo(Footer);
