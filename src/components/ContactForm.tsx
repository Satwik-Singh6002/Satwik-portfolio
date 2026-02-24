import React, { useState, useEffect, useRef } from 'react';
import clsx from 'clsx';
import { Mail, Linkedin, MapPin, Send, MessageSquare, User, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface FormData {
    name: string;
    email: string;
    message: string;
}

type FormStatus = 'idle' | 'sending' | 'sent' | 'error';

export default function ContactForm() {
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState<FormStatus>('idle');
    const [errors, setErrors] = useState<Partial<FormData>>({});

    const containerRef = useRef<HTMLDivElement>(null);
    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const infoItems = containerRef.current.querySelectorAll('.contact-info-item');

        // Entrance animation
        gsap.fromTo(infoItems,
            { opacity: 0, x: -30 },
            {
                opacity: 1,
                x: 0,
                duration: 0.8,
                stagger: 0.2,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 80%',
                }
            }
        );

        if (formRef.current) {
            gsap.fromTo(formRef.current,
                { opacity: 0, y: 40 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    scrollTrigger: {
                        trigger: formRef.current,
                        start: 'top 85%',
                    }
                }
            );
        }
    }, []);

    const validateForm = (): boolean => {
        const newErrors: Partial<FormData> = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }

        if (!formData.message.trim()) {
            newErrors.message = 'Message is required';
        } else if (formData.message.trim().length < 10) {
            newErrors.message = 'Message must be at least 10 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        setStatus('sending');

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Success
            setStatus('sent');
            setFormData({ name: '', email: '', message: '' });

            // Reset status after 5 seconds
            setTimeout(() => setStatus('idle'), 5000);
        } catch (error) {
            setStatus('error');
            setTimeout(() => setStatus('idle'), 3000);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name as keyof FormData]) {
            setErrors(prev => ({ ...prev, [name]: undefined }));
        }
    };

    return (
        <div ref={containerRef} className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative">
            {/* Background Decorative Blur */}
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-sky-500/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

            {/* Contact Info - Left Column */}
            <div className="lg:col-span-5 space-y-10 order-2 lg:order-1">
                <div className="contact-info-item">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-bold uppercase tracking-widest mb-4">
                        <Sparkles className="w-3 h-3" />
                        Available for Work
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-4">Let's build something <span className="gradient-text">exceptional</span> together.</h3>
                    <p className="text-slate-400 leading-relaxed">
                        Whether you have a specific project in mind or just want to explore possibilities,
                        my inbox is always open. I'll get back to you within 24 hours.
                    </p>
                </div>

                <div className="space-y-4">
                    <a
                        href="mailto:im.satwik06@gmail.com"
                        className="contact-info-item flex items-center gap-5 p-5 rounded-[2rem] bg-slate-900/40 border border-white/5 hover:border-sky-500/30 hover:bg-slate-900/60 transition-all group"
                    >
                        <div className="w-14 h-14 rounded-2xl bg-sky-500/10 flex items-center justify-center text-sky-400 group-hover:scale-110 group-hover:bg-sky-500 group-hover:text-white transition-all duration-500 shadow-lg shadow-sky-500/10">
                            <Mail className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Send an Email</p>
                            <p className="text-white font-bold group-hover:text-sky-400 transition-colors">im.satwik06@gmail.com</p>
                        </div>
                    </a>

                    <a
                        href="https://www.linkedin.com/in/satwik-singh-38a44036a"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-info-item flex items-center gap-5 p-5 rounded-[2rem] bg-slate-900/40 border border-white/5 hover:border-purple-500/30 hover:bg-slate-900/60 transition-all group"
                    >
                        <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400 group-hover:scale-110 group-hover:bg-purple-500 group-hover:text-white transition-all duration-500 shadow-lg shadow-purple-500/10">
                            <Linkedin className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">LinkedIn Profile</p>
                            <p className="text-white font-bold group-hover:text-purple-400 transition-colors">satwik-singh-38a44036a</p>
                        </div>
                    </a>

                    <div className="contact-info-item flex items-center gap-5 p-5 rounded-[2rem] bg-slate-900/40 border border-white/5 hover:border-emerald-500/30 transition-all group">
                        <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-500">
                            <MapPin className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Living In</p>
                            <p className="text-white font-bold group-hover:text-emerald-400 transition-colors">Jaipur, Rajasthan, India</p>
                        </div>
                    </div>
                </div>

                {/* Fun Stat - Hidden on smaller screens */}
                <div className="contact-info-item hidden lg:block pt-4">
                    <div className="p-6 rounded-[2.5rem] bg-gradient-to-br from-slate-900/80 to-slate-950/80 border border-white/5 shadow-2xl">
                        <div className="flex items-center gap-4 mb-3">
                            <div className="w-10 h-10 rounded-full bg-sky-500/20 flex items-center justify-center text-sky-400">
                                <Sparkles className="w-5 h-5" />
                            </div>
                            <p className="text-sm font-bold text-white uppercase tracking-wider">Fast Response Guaranteed</p>
                        </div>
                        <p className="text-xs text-slate-500 leading-relaxed">
                            I usually respond to all inquiries within 12-24 hours. Your vision is my priority.
                        </p>
                    </div>
                </div>
            </div>

            {/* Contact Form - Right Column */}
            <div className="lg:col-span-7 order-1 lg:order-2">
                <form
                    ref={formRef}
                    onSubmit={handleSubmit}
                    className="p-8 sm:p-10 rounded-[3rem] bg-slate-900/40 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black relative overflow-hidden"
                >
                    {/* Inner form glow */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 blur-3xl rounded-full" />

                    <div className="space-y-8 relative z-10">
                        {/* Title inside form for mobile */}
                        <div className="lg:hidden mb-8">
                            <h3 className="text-3xl font-bold text-white">Send a message</h3>
                        </div>

                        {/* Name Input */}
                        <div className="group relative">
                            <label className="flex items-center gap-2 text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-3 group-focus-within:text-sky-400 transition-colors">
                                <User className="w-3 h-3" />
                                Full Name
                            </label>
                            <div className="relative">
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name"
                                    disabled={status === 'sending'}
                                    className={clsx(
                                        "w-full bg-slate-950/50 border border-white/5 px-6 py-4 rounded-2xl text-white outline-none focus:bg-slate-950/80 focus:border-sky-500/50 transition-all",
                                        errors.name && "border-rose-500/50 ring-1 ring-rose-500/20"
                                    )}
                                />
                                {errors.name && <AlertCircle className="w-5 h-5 text-rose-500 absolute right-4 top-1/2 -translate-y-1/2" />}
                            </div>
                            {errors.name && <p className="mt-2 text-xs text-rose-400 font-medium pl-2">{errors.name}</p>}
                        </div>

                        {/* Email Input */}
                        <div className="group relative">
                            <label className="flex items-center gap-2 text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-3 group-focus-within:text-sky-400 transition-colors">
                                <Mail className="w-3 h-3" />
                                Email Address
                            </label>
                            <div className="relative">
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="your@email.com"
                                    disabled={status === 'sending'}
                                    className={clsx(
                                        "w-full bg-slate-950/50 border border-white/5 px-6 py-4 rounded-2xl text-white outline-none focus:bg-slate-950/80 focus:border-sky-500/50 transition-all",
                                        errors.email && "border-rose-500/50 ring-1 ring-rose-500/20"
                                    )}
                                />
                                {errors.email && <AlertCircle className="w-5 h-5 text-rose-500 absolute right-4 top-1/2 -translate-y-1/2" />}
                            </div>
                            {errors.email && <p className="mt-2 text-xs text-rose-400 font-medium pl-2">{errors.email}</p>}
                        </div>

                        {/* Message Input */}
                        <div className="group relative">
                            <label className="flex items-center gap-2 text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-3 group-focus-within:text-sky-400 transition-colors">
                                <MessageSquare className="w-3 h-3" />
                                Your Message
                            </label>
                            <div className="relative">
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows={5}
                                    placeholder="How can I help you today?"
                                    disabled={status === 'sending'}
                                    className={clsx(
                                        "w-full bg-slate-950/50 border border-white/5 px-6 py-5 rounded-2xl text-white outline-none focus:bg-slate-950/80 focus:border-sky-500/50 transition-all resize-none",
                                        errors.message && "border-rose-500/50 ring-1 ring-rose-500/20"
                                    )}
                                />
                            </div>
                            {errors.message && <p className="mt-2 text-xs text-rose-400 font-medium pl-2">{errors.message}</p>}
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={status === 'sending'}
                            className={clsx(
                                "w-full py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-sm flex items-center justify-center gap-3 transition-all relative overflow-hidden group/btn",
                                status === 'sending' ? "bg-slate-800 text-slate-500 cursor-not-allowed" : "bg-sky-500 text-white hover:bg-sky-400 shadow-xl shadow-sky-500/20 active:scale-[0.98]"
                            )}
                        >
                            {status === 'sending' ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-slate-500 border-t-white rounded-full animate-spin" />
                                    <span>Processing...</span>
                                </>
                            ) : status === 'sent' ? (
                                <>
                                    <CheckCircle2 className="w-5 h-5" />
                                    <span>Success!</span>
                                </>
                            ) : (
                                <>
                                    <Send className="w-5 h-5 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                                    <span>Initiate Connection</span>
                                </>
                            )}
                        </button>

                        {/* Status Message Overlay */}
                        {status === 'sent' && (
                            <div className="mt-6 flex items-center justify-center gap-2 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-bold animate-fade-in">
                                <CheckCircle2 className="w-4 h-4" />
                                Message delivered to my inbox!
                            </div>
                        )}
                        {status === 'error' && (
                            <div className="mt-6 flex items-center justify-center gap-2 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm font-bold animate-fade-in">
                                <AlertCircle className="w-4 h-4" />
                                Connection failed. Please try again.
                            </div>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
}
