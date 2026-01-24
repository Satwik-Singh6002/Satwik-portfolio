import { Link } from 'react-router-dom'
import {
    Target,
    Eye,
    Heart,
    Award,
    TrendingUp,
    CheckCircle,
    ArrowRight,
    LucideIcon
} from 'lucide-react'

interface Milestone {
    year: string
    event: string
    description: string
}

interface Value {
    icon: LucideIcon
    title: string
    description: string
}

const AboutPage = () => {
    const milestones: Milestone[] = [
        { year: '2018', event: 'Company Founded', description: 'R.D. Fin Enterprises established with a vision to democratize financial services.' },
        { year: '2019', event: 'First 1000 Customers', description: 'Reached our first milestone of serving 1000 happy customers.' },
        { year: '2020', event: 'Digital Transformation', description: 'Launched complete digital loan processing platform.' },
        { year: '2021', event: '₹100 Cr Disbursed', description: 'Crossed ₹100 crore in total loan disbursements.' },
        { year: '2022', event: 'Nationwide Expansion', description: 'Expanded operations to 15+ states across India.' },
        { year: '2023', event: '50,000+ Customers', description: 'Proudly serving 50,000+ satisfied customers pan-India.' }
    ]

    const values: Value[] = [
        {
            icon: Heart,
            title: 'Customer First',
            description: 'Every decision we make is centered around our customers\' needs and financial well-being.'
        },
        {
            icon: CheckCircle,
            title: 'Transparency',
            description: 'No hidden charges, no surprises. We believe in complete transparency in all our dealings.'
        },
        {
            icon: TrendingUp,
            title: 'Innovation',
            description: 'Continuously improving our processes and technology to serve you better and faster.'
        },
        {
            icon: Award,
            title: 'Excellence',
            description: 'Committed to delivering excellence in every interaction and service we provide.'
        }
    ]

    return (
        <>
            {/* Hero Section */}
            <section className="section" style={{
                paddingTop: '180px',
                background: 'linear-gradient(135deg, var(--primary-900), var(--primary-700))',
                color: 'white',
                textAlign: 'center'
            }}>
                <div className="container">
                    <span className="section-badge" style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>
                        About Us
                    </span>
                    <h1 style={{ color: 'white', marginBottom: 'var(--spacing-6)' }}>
                        Empowering Dreams,<br />One Loan at a Time
                    </h1>
                    <p style={{
                        fontSize: 'var(--text-xl)',
                        color: 'var(--primary-100)',
                        maxWidth: '700px',
                        margin: '0 auto'
                    }}>
                        R.D. Fin Enterprises is your trusted financial partner, committed to
                        providing accessible, affordable, and transparent loan solutions for all.
                    </p>
                </div>
            </section>

            {/* Founder Section */}
            <section className="section">
                <div className="container">
                    <div className="about-container" style={{ alignItems: 'flex-start' }}>
                        <div className="about-image">
                            <div style={{
                                width: '100%',
                                aspectRatio: '4/5',
                                background: 'linear-gradient(135deg, var(--primary-100), var(--primary-200))',
                                borderRadius: 'var(--radius-2xl)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                position: 'relative',
                                overflow: 'hidden'
                            }}>
                                <div style={{
                                    width: '150px',
                                    height: '150px',
                                    background: 'linear-gradient(135deg, var(--primary-600), var(--primary-800))',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'white',
                                    fontSize: 'var(--text-5xl)',
                                    fontWeight: '700',
                                    fontFamily: 'var(--font-heading)'
                                }}>
                                    GS
                                </div>
                            </div>
                            <div className="about-image-badge">
                                <div className="about-image-badge-value">5+</div>
                                <div className="about-image-badge-label">Years of Excellence</div>
                            </div>
                        </div>

                        <div className="about-content">
                            <span className="section-badge">Our Founder</span>
                            <h2>Gyanendra Narayan Singh</h2>
                            <p style={{ fontSize: 'var(--text-lg)', color: 'var(--neutral-600)', marginBottom: 'var(--spacing-6)' }}>
                                Founder & Managing Director
                            </p>

                            <p>
                                With a vision to make financial services accessible to every Indian,
                                <strong> Gyanendra Narayan Singh</strong> founded R.D. Fin Enterprises
                                with the mission to simplify lending and empower individuals and
                                businesses to achieve their financial goals.
                            </p>

                            <p>
                                Under his leadership, R.D. Fin Enterprises has grown from a small
                                financial services firm to a trusted name serving over 50,000 customers
                                across India. His philosophy of "Customer First, Always" has been the
                                driving force behind our success.
                            </p>

                            <blockquote style={{
                                padding: 'var(--spacing-6)',
                                background: 'var(--primary-50)',
                                borderLeft: '4px solid var(--primary-600)',
                                borderRadius: 'var(--radius-lg)',
                                fontStyle: 'italic',
                                color: 'var(--neutral-700)',
                                margin: 'var(--spacing-6) 0'
                            }}>
                                "At R.D. Fin Enterprises, we don't just provide loans – we provide
                                opportunities. Every loan we disburse represents someone's dream,
                                and we take that responsibility very seriously."
                                <footer style={{
                                    marginTop: 'var(--spacing-3)',
                                    fontStyle: 'normal',
                                    fontWeight: '600',
                                    color: 'var(--primary-700)'
                                }}>
                                    — Gyanendra Narayan Singh
                                </footer>
                            </blockquote>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="section" style={{ background: 'var(--neutral-50)' }}>
                <div className="container">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                        gap: 'var(--spacing-8)'
                    }}>
                        <div className="card" style={{ padding: 'var(--spacing-10)' }}>
                            <div style={{
                                width: '80px',
                                height: '80px',
                                background: 'linear-gradient(135deg, var(--primary-100), var(--primary-200))',
                                borderRadius: 'var(--radius-xl)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: 'var(--spacing-6)',
                                color: 'var(--primary-600)'
                            }}>
                                <Target size={40} />
                            </div>
                            <h3 style={{ marginBottom: 'var(--spacing-4)' }}>Our Mission</h3>
                            <p style={{ color: 'var(--neutral-600)', lineHeight: '1.8' }}>
                                To make financial services accessible, affordable, and transparent
                                for every Indian. We strive to simplify the lending process and
                                empower individuals and businesses to achieve their dreams through
                                responsible financing solutions.
                            </p>
                        </div>

                        <div className="card" style={{ padding: 'var(--spacing-10)' }}>
                            <div style={{
                                width: '80px',
                                height: '80px',
                                background: 'linear-gradient(135deg, var(--secondary-100), var(--secondary-200))',
                                borderRadius: 'var(--radius-xl)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: 'var(--spacing-6)',
                                color: 'var(--secondary-600)'
                            }}>
                                <Eye size={40} />
                            </div>
                            <h3 style={{ marginBottom: 'var(--spacing-4)' }}>Our Vision</h3>
                            <p style={{ color: 'var(--neutral-600)', lineHeight: '1.8' }}>
                                To become India's most trusted financial partner, known for our
                                customer-centric approach, innovative solutions, and commitment
                                to financial inclusion. We envision a future where everyone has
                                equal access to credit and opportunity.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-badge">Our Values</span>
                        <h2 className="section-title">What We Stand For</h2>
                        <p className="section-description">
                            Our core values guide every decision we make and every
                            interaction we have with our customers.
                        </p>
                    </div>

                    <div className="features-grid">
                        {values.map((value, index) => (
                            <div key={index} className="feature-card">
                                <div className="feature-icon">
                                    <value.icon size={32} />
                                </div>
                                <h4 className="feature-title">{value.title}</h4>
                                <p className="feature-description">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="section" style={{ background: 'var(--neutral-900)', color: 'white' }}>
                <div className="container">
                    <div className="section-header">
                        <span className="section-badge" style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>
                            Our Journey
                        </span>
                        <h2 className="section-title" style={{ color: 'white' }}>
                            Miles Crossed, Miles to Go
                        </h2>
                        <p className="section-description" style={{ color: 'var(--neutral-400)' }}>
                            A timeline of our growth and achievements over the years.
                        </p>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: 'var(--spacing-6)'
                    }}>
                        {milestones.map((milestone, index) => (
                            <div key={index} style={{
                                padding: 'var(--spacing-6)',
                                background: 'var(--neutral-800)',
                                borderRadius: 'var(--radius-xl)',
                                position: 'relative',
                                borderLeft: '4px solid var(--primary-500)'
                            }}>
                                <div style={{
                                    position: 'absolute',
                                    top: '-12px',
                                    left: 'var(--spacing-6)',
                                    background: 'var(--primary-600)',
                                    color: 'white',
                                    padding: 'var(--spacing-1) var(--spacing-3)',
                                    borderRadius: 'var(--radius-full)',
                                    fontSize: 'var(--text-sm)',
                                    fontWeight: '600'
                                }}>
                                    {milestone.year}
                                </div>
                                <h4 style={{ color: 'white', marginTop: 'var(--spacing-4)', marginBottom: 'var(--spacing-2)' }}>
                                    {milestone.event}
                                </h4>
                                <p style={{ color: 'var(--neutral-400)', margin: 0, fontSize: 'var(--text-sm)' }}>
                                    {milestone.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="section" style={{ background: 'linear-gradient(135deg, var(--primary-600), var(--primary-800))' }}>
                <div className="container">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: 'var(--spacing-8)',
                        textAlign: 'center'
                    }}>
                        <div>
                            <div style={{
                                fontFamily: 'var(--font-heading)',
                                fontSize: 'var(--text-5xl)',
                                fontWeight: '800',
                                color: 'white'
                            }}>
                                ₹500Cr+
                            </div>
                            <div style={{ color: 'var(--primary-200)', marginTop: 'var(--spacing-2)' }}>
                                Loans Disbursed
                            </div>
                        </div>
                        <div>
                            <div style={{
                                fontFamily: 'var(--font-heading)',
                                fontSize: 'var(--text-5xl)',
                                fontWeight: '800',
                                color: 'white'
                            }}>
                                50,000+
                            </div>
                            <div style={{ color: 'var(--primary-200)', marginTop: 'var(--spacing-2)' }}>
                                Happy Customers
                            </div>
                        </div>
                        <div>
                            <div style={{
                                fontFamily: 'var(--font-heading)',
                                fontSize: 'var(--text-5xl)',
                                fontWeight: '800',
                                color: 'white'
                            }}>
                                15+
                            </div>
                            <div style={{ color: 'var(--primary-200)', marginTop: 'var(--spacing-2)' }}>
                                States Covered
                            </div>
                        </div>
                        <div>
                            <div style={{
                                fontFamily: 'var(--font-heading)',
                                fontSize: 'var(--text-5xl)',
                                fontWeight: '800',
                                color: 'white'
                            }}>
                                98%
                            </div>
                            <div style={{ color: 'var(--primary-200)', marginTop: 'var(--spacing-2)' }}>
                                Customer Satisfaction
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section" style={{ textAlign: 'center' }}>
                <div className="container">
                    <h2>Join Our Growing Family</h2>
                    <p style={{
                        fontSize: 'var(--text-lg)',
                        color: 'var(--neutral-600)',
                        maxWidth: '600px',
                        margin: '0 auto var(--spacing-8)'
                    }}>
                        Experience the R.D. Fin Enterprises difference. Apply for a loan today
                        and let us help you achieve your financial goals.
                    </p>
                    <Link to="/apply" className="btn btn-primary btn-lg">
                        Apply Now
                        <ArrowRight size={20} />
                    </Link>
                </div>
            </section>
        </>
    )
}

export default AboutPage
