import { useState, FormEvent, ChangeEvent } from 'react'
import {
    Phone,
    Mail,
    MapPin,
    Clock,
    Send,
    MessageCircle,
    Headphones,
    LucideIcon
} from 'lucide-react'

interface FormData {
    name: string
    email: string
    phone: string
    subject: string
    message: string
}

interface ContactInfoItem {
    icon: LucideIcon
    title: string
    details: string[]
    action: string | null
}

interface FAQ {
    q: string
    a: string
}

const ContactPage = () => {
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    })
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
    const [submitted, setSubmitted] = useState<boolean>(false)

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setIsSubmitting(true)

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500))

        setIsSubmitting(false)
        setSubmitted(true)
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
    }

    const contactInfo: ContactInfoItem[] = [
        {
            icon: Phone,
            title: 'Phone',
            details: ['1800-XXX-XXXX (Toll Free)', '+91 98XXX XXXXX'],
            action: 'Call Now'
        },
        {
            icon: Mail,
            title: 'Email',
            details: ['contact@rdfinent.com', 'support@rdfinent.com'],
            action: 'Send Email'
        },
        {
            icon: MapPin,
            title: 'Head Office',
            details: ['R.D. Fin Enterprises', 'Financial District, Mumbai', 'Maharashtra 400001, India'],
            action: 'Get Directions'
        },
        {
            icon: Clock,
            title: 'Business Hours',
            details: ['Monday - Friday: 9:00 AM - 6:00 PM', 'Saturday: 10:00 AM - 4:00 PM', 'Sunday: Closed'],
            action: null
        }
    ]

    const faqs: FAQ[] = [
        { q: 'How long does the loan approval process take?', a: 'Our loan approval process typically takes 24-48 hours for most loan types. Gold loans are approved within 30 minutes.' },
        { q: 'What documents are required to apply for a loan?', a: 'Basic documents include KYC (PAN, Aadhaar), income proof (salary slips/ITR), and bank statements. Specific requirements vary by loan type.' },
        { q: 'Can I prepay my loan before the tenure ends?', a: 'Yes, prepayment is allowed for most loan types. Personal and business loans can be prepaid without any penalty after 6 EMIs.' },
        { q: 'How can I check my loan application status?', a: 'You can check your application status through our customer portal, mobile app, or by calling our toll-free number.' }
    ]

    return (
        <>
            {/* Header */}
            <section className="section" style={{
                paddingTop: '180px',
                paddingBottom: 'var(--spacing-16)',
                background: 'linear-gradient(135deg, var(--primary-900), var(--primary-700))',
                color: 'white',
                textAlign: 'center'
            }}>
                <div className="container">
                    <span className="section-badge" style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>
                        Contact Us
                    </span>
                    <h1 style={{ color: 'white', marginBottom: 'var(--spacing-4)' }}>
                        We're Here to Help
                    </h1>
                    <p style={{
                        fontSize: 'var(--text-xl)',
                        color: 'var(--primary-100)',
                        maxWidth: '600px',
                        margin: '0 auto'
                    }}>
                        Have questions about our loan products or need assistance?
                        Our team is ready to help you.
                    </p>
                </div>
            </section>

            {/* Contact Info Cards */}
            <section className="section" style={{ marginTop: '-60px', paddingTop: 0 }}>
                <div className="container">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                        gap: 'var(--spacing-6)'
                    }}>
                        {contactInfo.map((item, index) => (
                            <div key={index} className="card" style={{ padding: 'var(--spacing-6)', textAlign: 'center' }}>
                                <div style={{
                                    width: '60px',
                                    height: '60px',
                                    background: 'linear-gradient(135deg, var(--primary-100), var(--primary-200))',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto var(--spacing-4)',
                                    color: 'var(--primary-600)'
                                }}>
                                    <item.icon size={24} />
                                </div>
                                <h4 style={{ marginBottom: 'var(--spacing-3)' }}>{item.title}</h4>
                                {item.details.map((detail, idx) => (
                                    <p key={idx} style={{
                                        margin: 0,
                                        color: 'var(--neutral-600)',
                                        fontSize: 'var(--text-sm)',
                                        marginBottom: 'var(--spacing-1)'
                                    }}>
                                        {detail}
                                    </p>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form & Map */}
            <section className="section" style={{ background: 'var(--neutral-50)' }}>
                <div className="container">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: 'var(--spacing-12)',
                        alignItems: 'start'
                    }}>
                        {/* Form */}
                        <div className="card" style={{ padding: 'var(--spacing-8)' }}>
                            <h3 style={{ marginBottom: 'var(--spacing-2)' }}>Send us a Message</h3>
                            <p style={{ color: 'var(--neutral-600)', marginBottom: 'var(--spacing-6)' }}>
                                Fill out the form below and we'll get back to you within 24 hours.
                            </p>

                            {submitted ? (
                                <div style={{
                                    textAlign: 'center',
                                    padding: 'var(--spacing-12)',
                                    background: 'var(--secondary-50)',
                                    borderRadius: 'var(--radius-xl)'
                                }}>
                                    <div style={{
                                        width: '80px',
                                        height: '80px',
                                        background: 'var(--secondary-100)',
                                        borderRadius: '50%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        margin: '0 auto var(--spacing-4)',
                                        color: 'var(--secondary-600)'
                                    }}>
                                        <MessageCircle size={36} />
                                    </div>
                                    <h4 style={{ color: 'var(--secondary-700)' }}>Message Sent!</h4>
                                    <p style={{ color: 'var(--neutral-600)' }}>
                                        Thank you for reaching out. Our team will contact you shortly.
                                    </p>
                                    <button
                                        onClick={() => setSubmitted(false)}
                                        className="btn btn-secondary"
                                    >
                                        Send Another Message
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit}>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
                                        <div className="form-group">
                                            <label className="form-label">Full Name *</label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                className="form-input"
                                                placeholder="Enter your name"
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Phone Number *</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                className="form-input"
                                                placeholder="+91 98XXX XXXXX"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Email Address *</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="you@example.com"
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Subject</label>
                                        <select
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            className="form-select"
                                        >
                                            <option value="">Select a topic</option>
                                            <option value="loan-inquiry">Loan Inquiry</option>
                                            <option value="application-status">Application Status</option>
                                            <option value="payment-issue">Payment Issue</option>
                                            <option value="documentation">Documentation Help</option>
                                            <option value="complaint">Complaint</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Message *</label>
                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            className="form-textarea"
                                            rows={5}
                                            placeholder="How can we help you?"
                                            required
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="btn btn-primary btn-lg"
                                        style={{ width: '100%' }}
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting ? 'Sending...' : 'Send Message'}
                                        <Send size={18} />
                                    </button>
                                </form>
                            )}
                        </div>

                        {/* Support Info */}
                        <div>
                            <div className="card" style={{
                                padding: 'var(--spacing-8)',
                                background: 'linear-gradient(135deg, var(--primary-600), var(--primary-800))',
                                color: 'white',
                                marginBottom: 'var(--spacing-6)'
                            }}>
                                <div style={{
                                    width: '60px',
                                    height: '60px',
                                    background: 'rgba(255,255,255,0.2)',
                                    borderRadius: 'var(--radius-xl)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginBottom: 'var(--spacing-4)'
                                }}>
                                    <Headphones size={28} />
                                </div>
                                <h3 style={{ color: 'white', marginBottom: 'var(--spacing-3)' }}>
                                    24/7 Customer Support
                                </h3>
                                <p style={{ color: 'var(--primary-100)', marginBottom: 'var(--spacing-4)' }}>
                                    Our dedicated support team is available round the clock to
                                    assist you with any queries or concerns.
                                </p>
                                <a
                                    href="tel:1800XXXXXXX"
                                    className="btn"
                                    style={{
                                        background: 'white',
                                        color: 'var(--primary-700)',
                                        width: '100%'
                                    }}
                                >
                                    <Phone size={18} />
                                    Call Now: 1800-XXX-XXXX
                                </a>
                            </div>

                            {/* Map Placeholder */}
                            <div className="card" style={{ overflow: 'hidden' }}>
                                <div style={{
                                    height: '300px',
                                    background: 'var(--neutral-200)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexDirection: 'column',
                                    color: 'var(--neutral-500)'
                                }}>
                                    <MapPin size={48} style={{ marginBottom: 'var(--spacing-2)' }} />
                                    <p style={{ margin: 0 }}>Map Integration</p>
                                    <p style={{ margin: 0, fontSize: 'var(--text-sm)' }}>Google Maps will be displayed here</p>
                                </div>
                                <div style={{ padding: 'var(--spacing-4)' }}>
                                    <h5 style={{ marginBottom: 'var(--spacing-2)' }}>Head Office</h5>
                                    <p style={{ color: 'var(--neutral-600)', margin: 0, fontSize: 'var(--text-sm)' }}>
                                        R.D. Fin Enterprises, Financial District, Mumbai, Maharashtra 400001
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Preview */}
            <section className="section">
                <div className="container" style={{ textAlign: 'center' }}>
                    <h2>Frequently Asked Questions</h2>
                    <p style={{
                        color: 'var(--neutral-600)',
                        maxWidth: '500px',
                        margin: '0 auto var(--spacing-8)'
                    }}>
                        Find quick answers to common questions about our loan products and services.
                    </p>

                    <div style={{
                        maxWidth: '800px',
                        margin: '0 auto',
                        textAlign: 'left'
                    }}>
                        {faqs.map((faq, idx) => (
                            <div key={idx} style={{
                                padding: 'var(--spacing-5)',
                                borderBottom: '1px solid var(--neutral-200)'
                            }}>
                                <h5 style={{ marginBottom: 'var(--spacing-2)' }}>{faq.q}</h5>
                                <p style={{ color: 'var(--neutral-600)', margin: 0 }}>{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}

export default ContactPage
