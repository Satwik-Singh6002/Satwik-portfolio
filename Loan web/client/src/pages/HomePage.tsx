import { useState, ChangeEvent } from 'react'
import { Link } from 'react-router-dom'
import {
    ArrowRight,
    Star,
    Check,
    ChevronRight,
    User,
    Briefcase,
    Home,
    GraduationCap,
    Car,
    Coins,
    Clock,
    Shield,
    FileCheck,
    HeadphonesIcon,
    Zap,
    TrendingUp,
    LucideIcon
} from 'lucide-react'

interface LoanProduct {
    icon: LucideIcon
    title: string
    description: string
    rate: string
    features: string[]
    link: string
}

interface Feature {
    icon: LucideIcon
    title: string
    description: string
}

const HomePage = () => {
    const [loanAmount, setLoanAmount] = useState<number>(500000)
    const [tenure, setTenure] = useState<number>(36)
    const [interestRate, setInterestRate] = useState<number>(12)

    // EMI Calculation
    const calculateEMI = (): number => {
        const principal = loanAmount
        const monthlyRate = interestRate / 12 / 100
        const months = tenure

        if (monthlyRate === 0) return Math.round(principal / months)

        const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1)
        return Math.round(emi)
    }

    const emi = calculateEMI()
    const totalPayable = emi * tenure
    const totalInterest = totalPayable - loanAmount

    const formatCurrency = (amount: number): string => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(amount)
    }

    const loanProducts: LoanProduct[] = [
        {
            icon: User,
            title: 'Personal Loan',
            description: 'Quick personal loans for all your immediate needs with minimal documentation.',
            rate: '10.5%',
            features: ['Instant approval', 'No collateral', 'Flexible tenure'],
            link: '/loans#personal'
        },
        {
            icon: Briefcase,
            title: 'Business Loan',
            description: 'Fuel your business growth with customized loan solutions and quick disbursal.',
            rate: '12%',
            features: ['Up to ₹75 Lakhs', 'Quick processing', 'Collateral-free'],
            link: '/loans#business'
        },
        {
            icon: Home,
            title: 'Home Loan',
            description: 'Make your dream home a reality with affordable interest rates.',
            rate: '8.5%',
            features: ['Up to 30 years tenure', 'Balance transfer', 'Tax benefits'],
            link: '/loans#home'
        },
        {
            icon: GraduationCap,
            title: 'Education Loan',
            description: 'Invest in your future with comprehensive education financing.',
            rate: '9%',
            features: ['Study abroad', 'Moratorium period', '100% fee coverage'],
            link: '/loans#education'
        },
        {
            icon: Car,
            title: 'Vehicle Loan',
            description: 'Drive home your dream vehicle with easy financing options.',
            rate: '9.5%',
            features: ['100% on-road funding', 'Quick approval', 'Low EMI'],
            link: '/loans#vehicle'
        },
        {
            icon: Coins,
            title: 'Gold Loan',
            description: 'Instant cash against your gold with lowest interest rates.',
            rate: '7.5%',
            features: ['Instant disbursal', 'Secure storage', 'No income proof'],
            link: '/loans#gold'
        }
    ]

    const features: Feature[] = [
        {
            icon: Zap,
            title: 'Instant Approval',
            description: 'Get your loan approved within 24 hours with our streamlined digital process.'
        },
        {
            icon: Shield,
            title: '100% Secure',
            description: 'Your data is protected with bank-grade security and encryption standards.'
        },
        {
            icon: FileCheck,
            title: 'Minimal Documentation',
            description: 'Simple paperwork with digital document upload for faster processing.'
        },
        {
            icon: HeadphonesIcon,
            title: '24/7 Support',
            description: 'Dedicated customer support available round the clock for all your queries.'
        },
        {
            icon: TrendingUp,
            title: 'Competitive Rates',
            description: 'Industry-leading interest rates ensuring affordable EMIs for all.'
        },
        {
            icon: Clock,
            title: 'Quick Disbursal',
            description: 'Funds transferred directly to your account within 48 hours of approval.'
        }
    ]

    return (
        <>
            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <div className="hero-content">
                        <div className="hero-badge">
                            <Star size={16} fill="currentColor" />
                            Trusted by 50,000+ Customers
                        </div>

                        <h1 className="hero-title">
                            Your Financial Dreams,<br />
                            <span>Our Commitment</span>
                        </h1>

                        <p className="hero-description">
                            R.D. Fin Enterprises brings you quick, hassle-free loans with
                            transparent processes and competitive interest rates. From personal
                            needs to business growth, we're your trusted financial partner.
                        </p>

                        <div className="hero-buttons">
                            <Link to="/apply" className="btn btn-accent btn-lg">
                                Apply for Loan
                                <ArrowRight size={20} />
                            </Link>
                            <Link to="/loans" className="btn btn-secondary btn-lg" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: 'none' }}>
                                Explore Products
                            </Link>
                        </div>

                        <div className="hero-stats">
                            <div className="hero-stat">
                                <div className="hero-stat-value">₹500Cr+</div>
                                <div className="hero-stat-label">Loans Disbursed</div>
                            </div>
                            <div className="hero-stat">
                                <div className="hero-stat-value">50,000+</div>
                                <div className="hero-stat-label">Happy Customers</div>
                            </div>
                            <div className="hero-stat">
                                <div className="hero-stat-value">24 Hours</div>
                                <div className="hero-stat-label">Quick Approval</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Decorative shapes */}
                <div className="hero-visual">
                    <div className="hero-shapes">
                        <div className="hero-shape hero-shape-1"></div>
                        <div className="hero-shape hero-shape-2"></div>
                    </div>
                </div>
            </section>

            {/* Loan Products Section */}
            <section className="section" style={{ background: 'var(--neutral-50)' }}>
                <div className="container">
                    <div className="section-header">
                        <span className="section-badge">Our Products</span>
                        <h2 className="section-title">Loan Solutions for Every Need</h2>
                        <p className="section-description">
                            From personal requirements to business expansion, we offer
                            comprehensive loan products tailored to your financial goals.
                        </p>
                    </div>

                    <div className="loan-cards-grid">
                        {loanProducts.map((product, index) => (
                            <div key={index} className="loan-card">
                                <div className="loan-card-icon">
                                    <product.icon size={28} />
                                </div>
                                <h3 className="loan-card-title">{product.title}</h3>
                                <p className="loan-card-description">{product.description}</p>

                                <div className="loan-card-rate">
                                    <span className="loan-card-rate-value">{product.rate}</span>
                                    <span className="loan-card-rate-label">interest p.a. onwards</span>
                                </div>

                                <ul className="loan-card-features">
                                    {product.features.map((feature, idx) => (
                                        <li key={idx}>
                                            <Check size={16} />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                <Link to={product.link} className="btn btn-outline" style={{ width: '100%' }}>
                                    Learn More
                                    <ChevronRight size={18} />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* EMI Calculator Section */}
            <section id="calculator" className="section calculator-section">
                <div className="container">
                    <div className="calculator-container">
                        <div className="calculator-content">
                            <span className="section-badge" style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>
                                EMI Calculator
                            </span>
                            <h2>Plan Your Loan Repayment</h2>
                            <p>
                                Use our easy EMI calculator to estimate your monthly payments.
                                Adjust the loan amount, tenure, and interest rate to find the
                                perfect plan that fits your budget.
                            </p>
                            <ul style={{ listStyle: 'none', color: 'var(--neutral-300)' }}>
                                <li style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                                    <Check size={20} style={{ color: 'var(--secondary-400)' }} />
                                    Accurate EMI breakdown
                                </li>
                                <li style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                                    <Check size={20} style={{ color: 'var(--secondary-400)' }} />
                                    Transparent interest calculation
                                </li>
                                <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <Check size={20} style={{ color: 'var(--secondary-400)' }} />
                                    No hidden charges
                                </li>
                            </ul>
                        </div>

                        <div className="calculator-card">
                            <h3>Calculate Your EMI</h3>

                            <div className="calculator-slider-group">
                                <div className="calculator-slider-header">
                                    <span className="calculator-slider-label">Loan Amount</span>
                                    <span className="calculator-slider-value">{formatCurrency(loanAmount)}</span>
                                </div>
                                <input
                                    type="range"
                                    min="50000"
                                    max="5000000"
                                    step="50000"
                                    value={loanAmount}
                                    onChange={(e: ChangeEvent<HTMLInputElement>) => setLoanAmount(Number(e.target.value))}
                                    className="calculator-slider"
                                />
                            </div>

                            <div className="calculator-slider-group">
                                <div className="calculator-slider-header">
                                    <span className="calculator-slider-label">Tenure (Months)</span>
                                    <span className="calculator-slider-value">{tenure} months</span>
                                </div>
                                <input
                                    type="range"
                                    min="6"
                                    max="84"
                                    step="6"
                                    value={tenure}
                                    onChange={(e: ChangeEvent<HTMLInputElement>) => setTenure(Number(e.target.value))}
                                    className="calculator-slider"
                                />
                            </div>

                            <div className="calculator-slider-group">
                                <div className="calculator-slider-header">
                                    <span className="calculator-slider-label">Interest Rate (% p.a.)</span>
                                    <span className="calculator-slider-value">{interestRate}%</span>
                                </div>
                                <input
                                    type="range"
                                    min="7"
                                    max="24"
                                    step="0.5"
                                    value={interestRate}
                                    onChange={(e: ChangeEvent<HTMLInputElement>) => setInterestRate(Number(e.target.value))}
                                    className="calculator-slider"
                                />
                            </div>

                            <div className="calculator-results">
                                <div className="calculator-result">
                                    <div className="calculator-result-label">Monthly EMI</div>
                                    <div className="calculator-result-value highlight">{formatCurrency(emi)}</div>
                                </div>
                                <div className="calculator-result">
                                    <div className="calculator-result-label">Total Interest</div>
                                    <div className="calculator-result-value">{formatCurrency(totalInterest)}</div>
                                </div>
                                <div className="calculator-result">
                                    <div className="calculator-result-label">Total Payable</div>
                                    <div className="calculator-result-value">{formatCurrency(totalPayable)}</div>
                                </div>
                            </div>

                            <Link
                                to="/apply"
                                className="btn btn-primary btn-lg"
                                style={{ width: '100%', marginTop: 'var(--spacing-6)' }}
                            >
                                Apply for This Loan
                                <ArrowRight size={20} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-badge">Why Choose Us</span>
                        <h2 className="section-title">The R.D. Fin Enterprises Advantage</h2>
                        <p className="section-description">
                            We combine speed, security, and simplicity to deliver the best
                            loan experience for our customers.
                        </p>
                    </div>

                    <div className="features-grid">
                        {features.map((feature, index) => (
                            <div key={index} className="feature-card">
                                <div className="feature-icon">
                                    <feature.icon size={32} />
                                </div>
                                <h4 className="feature-title">{feature.title}</h4>
                                <p className="feature-description">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Get Started?</h2>
                        <p>
                            Apply now and get your loan approved within 24 hours.
                            Join thousands of satisfied customers who trust R.D. Fin Enterprises.
                        </p>
                        <div className="cta-buttons">
                            <Link to="/apply" className="btn btn-accent btn-lg">
                                Apply Now
                                <ArrowRight size={20} />
                            </Link>
                            <Link to="/contact" className="btn btn-lg" style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default HomePage
