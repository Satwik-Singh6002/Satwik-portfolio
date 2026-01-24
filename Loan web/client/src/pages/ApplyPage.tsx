import { useState, FormEvent, ChangeEvent } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
    ArrowRight,
    ArrowLeft,
    Check,
    User,
    Briefcase,
    Home,
    GraduationCap,
    Car,
    Coins,
    FileText,
    CheckCircle,
    LucideIcon
} from 'lucide-react'

interface FormData {
    loanType: string
    amount: string
    tenure: string
    purpose: string
    firstName: string
    lastName: string
    email: string
    phone: string
    dateOfBirth: string
    panNumber: string
    employmentType: string
    companyName: string
    designation: string
    monthlyIncome: string
    yearsOfExperience: string
    bankName: string
    accountNumber: string
    ifscCode: string
    accountType: string
}

interface LoanType {
    id: string
    icon: LucideIcon
    name: string
    rate: string
    maxAmount: string
}

interface Step {
    num: number
    name: string
    icon: LucideIcon
}

const ApplyPage = () => {
    const [step, setStep] = useState<number>(1)
    const [formData, setFormData] = useState<FormData>({
        loanType: '',
        amount: '',
        tenure: '',
        purpose: '',
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        panNumber: '',
        employmentType: '',
        companyName: '',
        designation: '',
        monthlyIncome: '',
        yearsOfExperience: '',
        bankName: '',
        accountNumber: '',
        ifscCode: '',
        accountType: ''
    })
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
    const [isSubmitted, setIsSubmitted] = useState<boolean>(false)

    const { isAuthenticated } = useAuth()

    const loanTypes: LoanType[] = [
        { id: 'personal', icon: User, name: 'Personal Loan', rate: '10.5%', maxAmount: '₹25 Lakhs' },
        { id: 'business', icon: Briefcase, name: 'Business Loan', rate: '12%', maxAmount: '₹75 Lakhs' },
        { id: 'home', icon: Home, name: 'Home Loan', rate: '8.5%', maxAmount: '₹5 Crore' },
        { id: 'education', icon: GraduationCap, name: 'Education Loan', rate: '9%', maxAmount: '₹75 Lakhs' },
        { id: 'vehicle', icon: Car, name: 'Vehicle Loan', rate: '9.5%', maxAmount: '₹1 Crore' },
        { id: 'gold', icon: Coins, name: 'Gold Loan', rate: '7.5%', maxAmount: '₹50 Lakhs' }
    ]

    const steps: Step[] = [
        { num: 1, name: 'Loan Type', icon: FileText },
        { num: 2, name: 'Loan Details', icon: FileText },
        { num: 3, name: 'Personal Info', icon: User },
        { num: 4, name: 'Employment', icon: Briefcase },
        { num: 5, name: 'Bank Details', icon: Home }
    ]

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const selectLoanType = (type: string) => {
        setFormData({ ...formData, loanType: type })
    }

    const nextStep = () => {
        if (step < 5) setStep(step + 1)
    }

    const prevStep = () => {
        if (step > 1) setStep(step - 1)
    }

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setIsSubmitting(true)

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000))

        setIsSubmitting(false)
        setIsSubmitted(true)
    }

    const formatCurrency = (value: string): string => {
        return new Intl.NumberFormat('en-IN').format(Number(value))
    }

    if (isSubmitted) {
        return (
            <section style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'var(--neutral-50)',
                padding: 'var(--spacing-20) 0'
            }}>
                <div className="container">
                    <div className="card" style={{
                        maxWidth: '600px',
                        margin: '0 auto',
                        padding: 'var(--spacing-12)',
                        textAlign: 'center'
                    }}>
                        <div style={{
                            width: '100px',
                            height: '100px',
                            background: 'var(--secondary-100)',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0 auto var(--spacing-6)',
                            color: 'var(--secondary-600)'
                        }}>
                            <CheckCircle size={48} />
                        </div>
                        <h2 style={{ color: 'var(--secondary-700)', marginBottom: 'var(--spacing-4)' }}>
                            Application Submitted Successfully!
                        </h2>
                        <p style={{ color: 'var(--neutral-600)', marginBottom: 'var(--spacing-2)' }}>
                            Your loan application has been received. Our team will review it and
                            contact you within 24 hours.
                        </p>
                        <p style={{
                            fontWeight: '600',
                            color: 'var(--primary-700)',
                            marginBottom: 'var(--spacing-8)'
                        }}>
                            Application ID: RDF2401XXXX
                        </p>
                        <div style={{ display: 'flex', gap: 'var(--spacing-4)', justifyContent: 'center' }}>
                            <Link to="/dashboard" className="btn btn-primary">
                                Go to Dashboard
                            </Link>
                            <Link to="/" className="btn btn-secondary">
                                Back to Home
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        )
    }

    return (
        <section style={{
            minHeight: '100vh',
            background: 'var(--neutral-50)',
            paddingTop: '120px',
            paddingBottom: 'var(--spacing-12)'
        }}>
            <div className="container">
                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-10)' }}>
                    <h1>Apply for a Loan</h1>
                    <p style={{ color: 'var(--neutral-600)', maxWidth: '500px', margin: '0 auto' }}>
                        Complete the form below to submit your loan application.
                        It only takes a few minutes.
                    </p>
                </div>

                {/* Progress Steps */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: 'var(--spacing-2)',
                    marginBottom: 'var(--spacing-10)',
                    flexWrap: 'wrap'
                }}>
                    {steps.map((s, idx) => (
                        <div key={s.num} style={{ display: 'flex', alignItems: 'center' }}>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 'var(--spacing-2)',
                                padding: 'var(--spacing-2) var(--spacing-4)',
                                background: step >= s.num ? 'var(--primary-600)' : 'var(--neutral-200)',
                                color: step >= s.num ? 'white' : 'var(--neutral-500)',
                                borderRadius: 'var(--radius-full)',
                                fontSize: 'var(--text-sm)',
                                fontWeight: '500'
                            }}>
                                {step > s.num ? <Check size={16} /> : s.num}
                                <span>
                                    {s.name}
                                </span>
                            </div>
                            {idx < steps.length - 1 && (
                                <div style={{
                                    width: '30px',
                                    height: '2px',
                                    background: step > s.num ? 'var(--primary-600)' : 'var(--neutral-200)',
                                    margin: '0 var(--spacing-1)'
                                }} />
                            )}
                        </div>
                    ))}
                </div>

                {/* Form Card */}
                <div className="card" style={{
                    maxWidth: '800px',
                    margin: '0 auto',
                    padding: 'var(--spacing-10)'
                }}>
                    <form onSubmit={handleSubmit}>
                        {/* Step 1: Loan Type */}
                        {step === 1 && (
                            <div>
                                <h3 style={{ marginBottom: 'var(--spacing-2)' }}>Select Loan Type</h3>
                                <p style={{ color: 'var(--neutral-500)', marginBottom: 'var(--spacing-6)' }}>
                                    Choose the type of loan you want to apply for
                                </p>

                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                                    gap: 'var(--spacing-4)'
                                }}>
                                    {loanTypes.map((loan) => (
                                        <div
                                            key={loan.id}
                                            onClick={() => selectLoanType(loan.id)}
                                            style={{
                                                padding: 'var(--spacing-5)',
                                                border: `2px solid ${formData.loanType === loan.id ? 'var(--primary-600)' : 'var(--neutral-200)'}`,
                                                borderRadius: 'var(--radius-xl)',
                                                cursor: 'pointer',
                                                background: formData.loanType === loan.id ? 'var(--primary-50)' : 'white',
                                                transition: 'all var(--transition-fast)'
                                            }}
                                        >
                                            <div style={{
                                                width: '48px',
                                                height: '48px',
                                                background: formData.loanType === loan.id ? 'var(--primary-600)' : 'var(--neutral-100)',
                                                borderRadius: 'var(--radius-lg)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                marginBottom: 'var(--spacing-3)',
                                                color: formData.loanType === loan.id ? 'white' : 'var(--neutral-600)'
                                            }}>
                                                <loan.icon size={24} />
                                            </div>
                                            <h5 style={{ marginBottom: 'var(--spacing-1)' }}>{loan.name}</h5>
                                            <p style={{
                                                fontSize: 'var(--text-sm)',
                                                color: 'var(--neutral-500)',
                                                margin: 0
                                            }}>
                                                From {loan.rate} p.a. • Up to {loan.maxAmount}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Step 2: Loan Details */}
                        {step === 2 && (
                            <div>
                                <h3 style={{ marginBottom: 'var(--spacing-2)' }}>Loan Details</h3>
                                <p style={{ color: 'var(--neutral-500)', marginBottom: 'var(--spacing-6)' }}>
                                    Enter the loan amount and tenure
                                </p>

                                <div className="form-group">
                                    <label className="form-label">Loan Amount (₹)</label>
                                    <input
                                        type="number"
                                        name="amount"
                                        value={formData.amount}
                                        onChange={handleChange}
                                        className="form-input"
                                        placeholder="Enter amount (e.g., 500000)"
                                        min="50000"
                                        required
                                    />
                                    {formData.amount && (
                                        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--neutral-500)', marginTop: 'var(--spacing-1)' }}>
                                            ₹{formatCurrency(formData.amount)}
                                        </p>
                                    )}
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Tenure (Months)</label>
                                    <select
                                        name="tenure"
                                        value={formData.tenure}
                                        onChange={handleChange}
                                        className="form-select"
                                        required
                                    >
                                        <option value="">Select tenure</option>
                                        <option value="12">12 months (1 year)</option>
                                        <option value="24">24 months (2 years)</option>
                                        <option value="36">36 months (3 years)</option>
                                        <option value="48">48 months (4 years)</option>
                                        <option value="60">60 months (5 years)</option>
                                        <option value="84">84 months (7 years)</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Purpose of Loan</label>
                                    <textarea
                                        name="purpose"
                                        value={formData.purpose}
                                        onChange={handleChange}
                                        className="form-textarea"
                                        rows={3}
                                        placeholder="Briefly describe the purpose of this loan"
                                        required
                                    />
                                </div>
                            </div>
                        )}

                        {/* Step 3: Personal Info */}
                        {step === 3 && (
                            <div>
                                <h3 style={{ marginBottom: 'var(--spacing-2)' }}>Personal Information</h3>
                                <p style={{ color: 'var(--neutral-500)', marginBottom: 'var(--spacing-6)' }}>
                                    Enter your personal details
                                </p>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
                                    <div className="form-group">
                                        <label className="form-label">First Name</label>
                                        <input
                                            type="text"
                                            name="firstName"
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="First name"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Last Name</label>
                                        <input
                                            type="text"
                                            name="lastName"
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="Last name"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Email Address</label>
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

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
                                    <div className="form-group">
                                        <label className="form-label">Phone Number</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="10 digit mobile number"
                                            pattern="[6-9][0-9]{9}"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Date of Birth</label>
                                        <input
                                            type="date"
                                            name="dateOfBirth"
                                            value={formData.dateOfBirth}
                                            onChange={handleChange}
                                            className="form-input"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">PAN Number</label>
                                    <input
                                        type="text"
                                        name="panNumber"
                                        value={formData.panNumber}
                                        onChange={handleChange}
                                        className="form-input"
                                        placeholder="ABCDE1234F"
                                        pattern="[A-Z]{5}[0-9]{4}[A-Z]{1}"
                                        style={{ textTransform: 'uppercase' }}
                                        required
                                    />
                                </div>
                            </div>
                        )}

                        {/* Step 4: Employment */}
                        {step === 4 && (
                            <div>
                                <h3 style={{ marginBottom: 'var(--spacing-2)' }}>Employment Details</h3>
                                <p style={{ color: 'var(--neutral-500)', marginBottom: 'var(--spacing-6)' }}>
                                    Tell us about your employment
                                </p>

                                <div className="form-group">
                                    <label className="form-label">Employment Type</label>
                                    <select
                                        name="employmentType"
                                        value={formData.employmentType}
                                        onChange={handleChange}
                                        className="form-select"
                                        required
                                    >
                                        <option value="">Select type</option>
                                        <option value="salaried">Salaried</option>
                                        <option value="self-employed">Self Employed</option>
                                        <option value="business">Business Owner</option>
                                        <option value="professional">Professional (Doctor, CA, etc.)</option>
                                    </select>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
                                    <div className="form-group">
                                        <label className="form-label">Company/Business Name</label>
                                        <input
                                            type="text"
                                            name="companyName"
                                            value={formData.companyName}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="Company name"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Designation</label>
                                        <input
                                            type="text"
                                            name="designation"
                                            value={formData.designation}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="Your designation"
                                            required
                                        />
                                    </div>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
                                    <div className="form-group">
                                        <label className="form-label">Monthly Income (₹)</label>
                                        <input
                                            type="number"
                                            name="monthlyIncome"
                                            value={formData.monthlyIncome}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="Net monthly income"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Years of Experience</label>
                                        <input
                                            type="number"
                                            name="yearsOfExperience"
                                            value={formData.yearsOfExperience}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="Total work experience"
                                            min="0"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 5: Bank Details */}
                        {step === 5 && (
                            <div>
                                <h3 style={{ marginBottom: 'var(--spacing-2)' }}>Bank Account Details</h3>
                                <p style={{ color: 'var(--neutral-500)', marginBottom: 'var(--spacing-6)' }}>
                                    Enter your bank account details for loan disbursement
                                </p>

                                <div className="form-group">
                                    <label className="form-label">Bank Name</label>
                                    <input
                                        type="text"
                                        name="bankName"
                                        value={formData.bankName}
                                        onChange={handleChange}
                                        className="form-input"
                                        placeholder="Enter bank name"
                                        required
                                    />
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
                                    <div className="form-group">
                                        <label className="form-label">Account Number</label>
                                        <input
                                            type="text"
                                            name="accountNumber"
                                            value={formData.accountNumber}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="Account number"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">IFSC Code</label>
                                        <input
                                            type="text"
                                            name="ifscCode"
                                            value={formData.ifscCode}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="IFSC code"
                                            style={{ textTransform: 'uppercase' }}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Account Type</label>
                                    <select
                                        name="accountType"
                                        value={formData.accountType}
                                        onChange={handleChange}
                                        className="form-select"
                                        required
                                    >
                                        <option value="">Select account type</option>
                                        <option value="savings">Savings Account</option>
                                        <option value="current">Current Account</option>
                                    </select>
                                </div>

                                <div style={{
                                    padding: 'var(--spacing-5)',
                                    background: 'var(--neutral-50)',
                                    borderRadius: 'var(--radius-lg)',
                                    marginTop: 'var(--spacing-6)'
                                }}>
                                    <label style={{
                                        display: 'flex',
                                        alignItems: 'flex-start',
                                        gap: 'var(--spacing-3)',
                                        cursor: 'pointer'
                                    }}>
                                        <input type="checkbox" required style={{ marginTop: '4px' }} />
                                        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--neutral-600)' }}>
                                            I hereby declare that all the information provided is true and correct.
                                            I authorize R.D. Fin Enterprises to verify my details and agree to the
                                            <Link to="/terms" style={{ marginLeft: '4px' }}>Terms & Conditions</Link>.
                                        </span>
                                    </label>
                                </div>
                            </div>
                        )}

                        {/* Navigation Buttons */}
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginTop: 'var(--spacing-8)',
                            paddingTop: 'var(--spacing-6)',
                            borderTop: '1px solid var(--neutral-200)'
                        }}>
                            {step > 1 ? (
                                <button
                                    type="button"
                                    onClick={prevStep}
                                    className="btn btn-secondary"
                                >
                                    <ArrowLeft size={18} />
                                    Previous
                                </button>
                            ) : (
                                <div />
                            )}

                            {step < 5 ? (
                                <button
                                    type="button"
                                    onClick={nextStep}
                                    className="btn btn-primary"
                                    disabled={step === 1 && !formData.loanType}
                                >
                                    Next Step
                                    <ArrowRight size={18} />
                                </button>
                            ) : (
                                <button
                                    type="submit"
                                    className="btn btn-primary btn-lg"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? 'Submitting...' : 'Submit Application'}
                                    <ArrowRight size={18} />
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                {/* Help Text */}
                <p style={{
                    textAlign: 'center',
                    marginTop: 'var(--spacing-6)',
                    color: 'var(--neutral-500)',
                    fontSize: 'var(--text-sm)'
                }}>
                    Need help? Call us at <a href="tel:1800XXXXXXX">1800-XXX-XXXX</a> or
                    email <a href="mailto:support@rdfinent.com">support@rdfinent.com</a>
                </p>
            </div>
        </section>
    )
}

export default ApplyPage
