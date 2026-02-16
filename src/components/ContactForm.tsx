import React, { useState } from 'react';
import clsx from 'clsx';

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
            // Simulate API call - replace with actual endpoint
            await new Promise(resolve => setTimeout(resolve, 1500));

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
        // Clear error when user starts typing
        if (errors[name as keyof FormData]) {
            setErrors(prev => ({ ...prev, [name]: undefined }));
        }
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 md:gap-12">
            {/* Contact Info */}
            <div className="space-y-6 sm:space-y-8 order-2 md:order-1">
                <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">Let's Connect</h3>
                    <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                        I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
                        Feel free to reach out!
                    </p>
                </div>

                {/* Contact Cards */}
                <div className="space-y-3 sm:space-y-4">
                    <a
                        href="mailto:im.satwik06@gmail.com"
                        className="card flex items-center gap-3 sm:gap-4 group"
                    >
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center text-lg sm:text-xl group-hover:scale-110 transition-transform flex-shrink-0">
                            ✉️
                        </div>
                        <div className="min-w-0 flex-1">
                            <h4 className="font-semibold text-sm sm:text-base text-white group-hover:text-sky-400 transition-colors">Email</h4>
                            <p className="text-slate-400 text-xs sm:text-sm truncate">im.satwik06@gmail.com</p>
                        </div>
                    </a>

                    <a
                        href="https://www.linkedin.com/in/satwik-singh-38a44036a"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="card flex items-center gap-3 sm:gap-4 group"
                    >
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-lg sm:text-xl group-hover:scale-110 transition-transform flex-shrink-0">
                            💼
                        </div>
                        <div className="min-w-0 flex-1">
                            <h4 className="font-semibold text-sm sm:text-base text-white group-hover:text-sky-400 transition-colors">LinkedIn</h4>
                            <p className="text-slate-400 text-xs sm:text-sm truncate">satwik-singh-38a44036a</p>
                        </div>
                    </a>

                    <div className="card flex items-center gap-3 sm:gap-4">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center text-lg sm:text-xl flex-shrink-0">
                            📍
                        </div>
                        <div className="min-w-0 flex-1">
                            <h4 className="font-semibold text-sm sm:text-base text-white">Location</h4>
                            <p className="text-slate-400 text-xs sm:text-sm">Jaipur, Rajasthan, India</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="card space-y-4 sm:space-y-5 md:space-y-6 order-1 md:order-2">
                {/* Name Field */}
                <div>
                    <label htmlFor="name" className="block text-xs sm:text-sm font-medium text-slate-300 mb-1.5 sm:mb-2">
                        Your Name
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={clsx(
                            'w-full px-3 py-2.5 sm:px-4 sm:py-3 rounded-lg sm:rounded-xl bg-white/5 border text-sm sm:text-base text-white placeholder-slate-500 transition-all duration-300',
                            errors.name
                                ? 'border-red-500 focus:border-red-400'
                                : 'border-white/10 focus:border-sky-500'
                        )}
                        placeholder="John Doe"
                        disabled={status === 'sending'}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                    {errors.name && (
                        <p id="name-error" className="mt-1 text-xs sm:text-sm text-red-400">{errors.name}</p>
                    )}
                </div>

                {/* Email Field */}
                <div>
                    <label htmlFor="email" className="block text-xs sm:text-sm font-medium text-slate-300 mb-1.5 sm:mb-2">
                        Email Address
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={clsx(
                            'w-full px-3 py-2.5 sm:px-4 sm:py-3 rounded-lg sm:rounded-xl bg-white/5 border text-sm sm:text-base text-white placeholder-slate-500 transition-all duration-300',
                            errors.email
                                ? 'border-red-500 focus:border-red-400'
                                : 'border-white/10 focus:border-sky-500'
                        )}
                        placeholder="john@example.com"
                        disabled={status === 'sending'}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {errors.email && (
                        <p id="email-error" className="mt-1 text-xs sm:text-sm text-red-400">{errors.email}</p>
                    )}
                </div>

                {/* Message Field */}
                <div>
                    <label htmlFor="message" className="block text-xs sm:text-sm font-medium text-slate-300 mb-1.5 sm:mb-2">
                        Your Message
                    </label>
                    <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                        className={clsx(
                            'w-full px-3 py-2.5 sm:px-4 sm:py-3 rounded-lg sm:rounded-xl bg-white/5 border text-sm sm:text-base text-white placeholder-slate-500 resize-none transition-all duration-300',
                            errors.message
                                ? 'border-red-500 focus:border-red-400'
                                : 'border-white/10 focus:border-sky-500'
                        )}
                        placeholder="Tell me about your project..."
                        disabled={status === 'sending'}
                        aria-invalid={!!errors.message}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                    />
                    {errors.message && (
                        <p id="message-error" className="mt-1 text-xs sm:text-sm text-red-400">{errors.message}</p>
                    )}
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={status === 'sending'}
                    className={clsx(
                        'w-full py-2.5 sm:py-3 px-5 sm:px-6 rounded-lg sm:rounded-xl text-sm sm:text-base font-semibold text-white transition-all duration-300',
                        status === 'sending'
                            ? 'bg-slate-600 cursor-not-allowed'
                            : 'btn-primary'
                    )}
                >
                    {status === 'sending' ? (
                        <span className="flex items-center justify-center gap-2">
                            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            Sending...
                        </span>
                    ) : (
                        'Send Message'
                    )}
                </button>

                {/* Status Messages */}
                {status === 'sent' && (
                    <div className="p-3 sm:p-4 rounded-lg sm:rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm text-center">
                        ✅ Message sent successfully! I'll get back to you soon.
                    </div>
                )}
                {status === 'error' && (
                    <div className="p-3 sm:p-4 rounded-lg sm:rounded-xl bg-red-500/20 border border-red-500/30 text-red-400 text-xs sm:text-sm text-center">
                        ❌ Something went wrong. Please try again later.
                    </div>
                )}
            </form>
        </div>
    );
}
