import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
    User,
    Briefcase,
    Home,
    GraduationCap,
    Car,
    Coins,
    Check,
    ArrowRight,
    FileText,
    Clock,
    Percent,
    IndianRupee,
    LucideIcon
} from 'lucide-react'

interface LoanProduct {
    id: string
    icon: LucideIcon
    title: string
    description: string
    minAmount: string
    maxAmount: string
    interestRate: string
    tenure: string
    processingFee: string
    features: string[]
    documents: string[]
    eligibility: string[]
}

const LoanProductsPage = () => {
    const [activeTab, setActiveTab] = useState<string>('all')

    const loanProducts: LoanProduct[] = [
        {
            id: 'personal',
            icon: User,
            title: 'Personal Loan',
            description: 'Quick personal loans for your immediate financial needs. Whether it\'s for medical emergencies, travel, wedding, or any personal requirements, we\'ve got you covered with competitive interest rates and flexible repayment options.',
            minAmount: '₹50,000',
            maxAmount: '₹25,00,000',
            interestRate: '10.5% - 18%',
            tenure: '12 - 60 months',
            processingFee: '1.5%',
            features: [
                'Instant approval in 24 hours',
                'Minimal documentation required',
                'No collateral or security needed',
                'Flexible tenure up to 5 years',
                'Pre-payment without penalty',
                'Dedicated relationship manager'
            ],
            documents: [
                'PAN Card',
                'Aadhaar Card',
                'Latest 3 months salary slips',
                'Bank statements (6 months)',
                'Address proof'
            ],
            eligibility: [
                'Age: 21-58 years',
                'Minimum income: ₹25,000/month',
                'Employment type: Salaried/Self-employed',
                'Credit score: 650+'
            ]
        },
        {
            id: 'business',
            icon: Briefcase,
            title: 'Business Loan',
            description: 'Fuel your business growth with our tailored business loans. From working capital to expansion plans, equipment purchase to inventory management, we provide the financial backing your business needs.',
            minAmount: '₹1,00,000',
            maxAmount: '₹75,00,000',
            interestRate: '12% - 24%',
            tenure: '12 - 84 months',
            processingFee: '2%',
            features: [
                'Collateral-free loans up to ₹50 Lakhs',
                'Quick disbursal within 48 hours',
                'Flexible repayment options',
                'No hidden charges',
                'Dedicated relationship manager',
                'Overdraft facility available'
            ],
            documents: [
                'Business registration documents',
                'GST returns (last 12 months)',
                'Bank statements (12 months)',
                'ITR (last 2 years)',
                'KYC documents of proprietor/partners'
            ],
            eligibility: [
                'Age: 25-65 years',
                'Business vintage: 2+ years',
                'Minimum turnover: ₹10 Lakhs/year',
                'Credit score: 680+'
            ]
        },
        {
            id: 'home',
            icon: Home,
            title: 'Home Loan',
            description: 'Make your dream home a reality with our affordable home loans. Whether you\'re buying a new home, constructing, or renovating, our home loans come with attractive interest rates and long repayment tenure.',
            minAmount: '₹5,00,000',
            maxAmount: '₹5,00,00,000',
            interestRate: '8.5% - 11%',
            tenure: '60 - 360 months',
            processingFee: '0.5%',
            features: [
                'Interest rates starting 8.5%',
                'Up to 90% of property value financed',
                'Tenure up to 30 years',
                'Balance transfer facility',
                'Top-up loan available',
                'Tax benefits under Section 80C & 24'
            ],
            documents: [
                'Property documents',
                'Sale agreement',
                'KYC documents',
                'Income proof (salary slips/ITR)',
                'Bank statements (6 months)',
                'Property valuation report'
            ],
            eligibility: [
                'Age: 23-55 years',
                'Minimum income: ₹40,000/month',
                'Stable employment: 2+ years',
                'Credit score: 700+'
            ]
        },
        {
            id: 'education',
            icon: GraduationCap,
            title: 'Education Loan',
            description: 'Invest in your future with our education loans. We support your academic aspirations for studies in India or abroad, covering tuition fees, accommodation, and other educational expenses.',
            minAmount: '₹1,00,000',
            maxAmount: '₹75,00,000',
            interestRate: '9% - 14%',
            tenure: '36 - 180 months',
            processingFee: '1%',
            features: [
                'Cover 100% of education expenses',
                'Moratorium period during study',
                'No collateral up to ₹7.5 Lakhs',
                'Tax benefits under Section 80E',
                'Quick processing for top universities',
                'Part-payment allowed'
            ],
            documents: [
                'Admission letter',
                'Fee structure',
                'Academic records (10th, 12th, Graduation)',
                'Co-applicant KYC and income proof',
                'Collateral documents (if applicable)'
            ],
            eligibility: [
                'Age: 18-35 years',
                'Admission to recognized institution',
                'Co-applicant required (parent/guardian)',
                'Credit score: 600+ (co-applicant)'
            ]
        },
        {
            id: 'vehicle',
            icon: Car,
            title: 'Vehicle Loan',
            description: 'Drive your dream vehicle home with our attractive auto loans. Whether it\'s a two-wheeler, car, or commercial vehicle, we offer quick approvals and competitive interest rates.',
            minAmount: '₹50,000',
            maxAmount: '₹1,00,00,000',
            interestRate: '9.5% - 15%',
            tenure: '12 - 84 months',
            processingFee: '1%',
            features: [
                'Up to 100% on-road funding',
                'Flexible tenure up to 7 years',
                'Quick approval within 24 hours',
                'Attractive interest rates',
                'Minimal documentation',
                'Pre-owned vehicles also financed'
            ],
            documents: [
                'Proforma invoice/Quotation',
                'KYC documents',
                'Income proof',
                'Bank statements (3 months)',
                'Driving license'
            ],
            eligibility: [
                'Age: 21-60 years',
                'Minimum income: ₹20,000/month',
                'Employment type: Salaried/Self-employed',
                'Credit score: 650+'
            ]
        },
        {
            id: 'gold',
            icon: Coins,
            title: 'Gold Loan',
            description: 'Unlock the value of your gold jewelry with our instant gold loans. Get quick cash without selling your precious ornaments, with transparent valuation and secure storage.',
            minAmount: '₹10,000',
            maxAmount: '₹50,00,000',
            interestRate: '7.5% - 16%',
            tenure: '3 - 36 months',
            processingFee: '0.5%',
            features: [
                'Lowest interest rates from 7.5%',
                'Instant disbursal within 30 minutes',
                'No income proof required',
                'Secure gold storage with insurance',
                'Flexible repayment options',
                'Minimal documentation'
            ],
            documents: [
                'KYC documents (Aadhaar/PAN)',
                'Gold ornaments for pledging',
                'Address proof'
            ],
            eligibility: [
                'Age: 18-70 years',
                'Gold purity: 18-24 karat',
                'No income proof required',
                'No credit score requirement'
            ]
        }
    ]

    const filteredProducts = activeTab === 'all'
        ? loanProducts
        : loanProducts.filter(p => p.id === activeTab)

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
                        Our Products
                    </span>
                    <h1 style={{ color: 'white', marginBottom: 'var(--spacing-4)' }}>
                        Loan Products for Every Need
                    </h1>
                    <p style={{
                        fontSize: 'var(--text-xl)',
                        color: 'var(--primary-100)',
                        maxWidth: '700px',
                        margin: '0 auto'
                    }}>
                        Choose from our wide range of loan products designed to meet your
                        personal and business financial requirements.
                    </p>
                </div>
            </section>

            {/* Filter Tabs */}
            <section style={{
                position: 'sticky',
                top: '80px',
                background: 'white',
                zIndex: 100,
                borderBottom: '1px solid var(--neutral-200)',
                padding: 'var(--spacing-4) 0'
            }}>
                <div className="container">
                    <div style={{
                        display: 'flex',
                        gap: 'var(--spacing-2)',
                        overflowX: 'auto',
                        paddingBottom: 'var(--spacing-2)'
                    }}>
                        <button
                            onClick={() => setActiveTab('all')}
                            className={`btn ${activeTab === 'all' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                        >
                            All Loans
                        </button>
                        {loanProducts.map(product => (
                            <button
                                key={product.id}
                                onClick={() => setActiveTab(product.id)}
                                className={`btn ${activeTab === product.id ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                                style={{ whiteSpace: 'nowrap' }}
                            >
                                <product.icon size={16} />
                                {product.title}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Products List */}
            <section className="section" style={{ background: 'var(--neutral-50)' }}>
                <div className="container">
                    {filteredProducts.map((product) => (
                        <div
                            key={product.id}
                            id={product.id}
                            className="card"
                            style={{
                                marginBottom: 'var(--spacing-8)',
                                padding: 'var(--spacing-10)'
                            }}
                        >
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: '1fr 300px',
                                gap: 'var(--spacing-10)',
                                alignItems: 'start'
                            }}>
                                {/* Main Content */}
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)', marginBottom: 'var(--spacing-6)' }}>
                                        <div style={{
                                            width: '64px',
                                            height: '64px',
                                            background: 'linear-gradient(135deg, var(--primary-100), var(--primary-200))',
                                            borderRadius: 'var(--radius-xl)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'var(--primary-600)'
                                        }}>
                                            <product.icon size={28} />
                                        </div>
                                        <div>
                                            <h2 style={{ marginBottom: 0 }}>{product.title}</h2>
                                            <p style={{ color: 'var(--neutral-500)', margin: 0, fontSize: 'var(--text-sm)' }}>
                                                Starting at {product.interestRate.split(' - ')[0]} p.a.
                                            </p>
                                        </div>
                                    </div>

                                    <p style={{ fontSize: 'var(--text-lg)', color: 'var(--neutral-600)', marginBottom: 'var(--spacing-8)' }}>
                                        {product.description}
                                    </p>

                                    {/* Quick Stats */}
                                    <div style={{
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(4, 1fr)',
                                        gap: 'var(--spacing-4)',
                                        marginBottom: 'var(--spacing-8)'
                                    }}>
                                        <div style={{
                                            padding: 'var(--spacing-4)',
                                            background: 'var(--neutral-50)',
                                            borderRadius: 'var(--radius-lg)',
                                            textAlign: 'center'
                                        }}>
                                            <IndianRupee size={20} style={{ color: 'var(--primary-600)', marginBottom: 'var(--spacing-2)' }} />
                                            <div style={{ fontSize: 'var(--text-sm)', color: 'var(--neutral-500)' }}>Amount</div>
                                            <div style={{ fontWeight: '600', fontSize: 'var(--text-sm)' }}>{product.minAmount} - {product.maxAmount}</div>
                                        </div>
                                        <div style={{
                                            padding: 'var(--spacing-4)',
                                            background: 'var(--neutral-50)',
                                            borderRadius: 'var(--radius-lg)',
                                            textAlign: 'center'
                                        }}>
                                            <Percent size={20} style={{ color: 'var(--primary-600)', marginBottom: 'var(--spacing-2)' }} />
                                            <div style={{ fontSize: 'var(--text-sm)', color: 'var(--neutral-500)' }}>Interest Rate</div>
                                            <div style={{ fontWeight: '600', fontSize: 'var(--text-sm)' }}>{product.interestRate}</div>
                                        </div>
                                        <div style={{
                                            padding: 'var(--spacing-4)',
                                            background: 'var(--neutral-50)',
                                            borderRadius: 'var(--radius-lg)',
                                            textAlign: 'center'
                                        }}>
                                            <Clock size={20} style={{ color: 'var(--primary-600)', marginBottom: 'var(--spacing-2)' }} />
                                            <div style={{ fontSize: 'var(--text-sm)', color: 'var(--neutral-500)' }}>Tenure</div>
                                            <div style={{ fontWeight: '600', fontSize: 'var(--text-sm)' }}>{product.tenure}</div>
                                        </div>
                                        <div style={{
                                            padding: 'var(--spacing-4)',
                                            background: 'var(--neutral-50)',
                                            borderRadius: 'var(--radius-lg)',
                                            textAlign: 'center'
                                        }}>
                                            <FileText size={20} style={{ color: 'var(--primary-600)', marginBottom: 'var(--spacing-2)' }} />
                                            <div style={{ fontSize: 'var(--text-sm)', color: 'var(--neutral-500)' }}>Processing Fee</div>
                                            <div style={{ fontWeight: '600', fontSize: 'var(--text-sm)' }}>{product.processingFee}</div>
                                        </div>
                                    </div>

                                    {/* Features */}
                                    <h4 style={{ marginBottom: 'var(--spacing-4)' }}>Key Features</h4>
                                    <div style={{
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(2, 1fr)',
                                        gap: 'var(--spacing-3)',
                                        marginBottom: 'var(--spacing-6)'
                                    }}>
                                        {product.features.map((feature, idx) => (
                                            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)' }}>
                                                <Check size={18} style={{ color: 'var(--secondary-500)', flexShrink: 0 }} />
                                                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--neutral-700)' }}>{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Sidebar */}
                                <div style={{
                                    background: 'var(--neutral-50)',
                                    padding: 'var(--spacing-6)',
                                    borderRadius: 'var(--radius-xl)',
                                    position: 'sticky',
                                    top: '150px'
                                }}>
                                    <h5 style={{ marginBottom: 'var(--spacing-4)' }}>Eligibility</h5>
                                    <ul style={{ listStyle: 'none', marginBottom: 'var(--spacing-6)' }}>
                                        {product.eligibility.map((item, idx) => (
                                            <li key={idx} style={{
                                                padding: 'var(--spacing-2) 0',
                                                borderBottom: idx < product.eligibility.length - 1 ? '1px solid var(--neutral-200)' : 'none',
                                                fontSize: 'var(--text-sm)',
                                                color: 'var(--neutral-700)'
                                            }}>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>

                                    <h5 style={{ marginBottom: 'var(--spacing-4)' }}>Documents Required</h5>
                                    <ul style={{ listStyle: 'none', marginBottom: 'var(--spacing-6)' }}>
                                        {product.documents.map((doc, idx) => (
                                            <li key={idx} style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 'var(--spacing-2)',
                                                padding: 'var(--spacing-2) 0',
                                                fontSize: 'var(--text-sm)',
                                                color: 'var(--neutral-700)'
                                            }}>
                                                <FileText size={14} style={{ color: 'var(--neutral-400)' }} />
                                                {doc}
                                            </li>
                                        ))}
                                    </ul>

                                    <Link
                                        to="/apply"
                                        className="btn btn-primary"
                                        style={{ width: '100%' }}
                                    >
                                        Apply Now
                                        <ArrowRight size={18} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>Not Sure Which Loan is Right for You?</h2>
                        <p>
                            Speak to our loan experts who will help you find the perfect
                            loan product based on your needs and eligibility.
                        </p>
                        <div className="cta-buttons">
                            <Link to="/contact" className="btn btn-accent btn-lg">
                                Talk to an Expert
                                <ArrowRight size={20} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default LoanProductsPage
