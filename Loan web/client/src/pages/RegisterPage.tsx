import { useState, FormEvent, ChangeEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Eye, EyeOff, Mail, Lock, User, Phone, ArrowRight, Check } from 'lucide-react'

interface FormData {
    firstName: string
    lastName: string
    email: string
    phone: string
    password: string
    confirmPassword: string
}

const RegisterPage = () => {
    const [formData, setFormData] = useState<FormData>({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: ''
    })
    const [showPassword, setShowPassword] = useState<boolean>(false)
    const [error, setError] = useState<string>('')
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [agreeTerms, setAgreeTerms] = useState<boolean>(false)

    const { register } = useAuth()
    const navigate = useNavigate()

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
        setError('')
    }

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match')
            return
        }

        if (!agreeTerms) {
            setError('Please agree to the terms and conditions')
            return
        }

        setIsLoading(true)
        setError('')

        const result = await register({
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            phone: formData.phone,
            password: formData.password
        })

        setIsLoading(false)

        if (result.success) {
            navigate('/dashboard')
        } else {
            setError(result.message || 'Registration failed')
        }
    }

    const benefits: string[] = [
        'Track your loan applications in real-time',
        'Upload and manage documents securely',
        'Get personalized loan recommendations',
        'Access exclusive offers and rates',
        'Manage EMI payments easily'
    ]

    return (
        <section style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            background: 'linear-gradient(135deg, var(--primary-900), var(--primary-700))',
            padding: 'var(--spacing-20) 0'
        }}>
            <div className="container">
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 'var(--spacing-12)',
                    alignItems: 'center',
                    maxWidth: '1000px',
                    margin: '0 auto'
                }}>
                    {/* Left Side - Branding */}
                    <div style={{ color: 'white' }}>
                        <Link to="/" style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 'var(--spacing-3)',
                            color: 'white',
                            marginBottom: 'var(--spacing-8)'
                        }}>
                            <div style={{
                                width: '48px',
                                height: '48px',
                                background: 'rgba(255,255,255,0.2)',
                                borderRadius: 'var(--radius-lg)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: '800'
                            }}>
                                RD
                            </div>
                            <span style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--text-xl)', fontWeight: '700' }}>
                                R.D. Fin Enterprises
                            </span>
                        </Link>

                        <h1 style={{ color: 'white', fontSize: 'var(--text-4xl)', marginBottom: 'var(--spacing-4)' }}>
                            Create Your Account
                        </h1>
                        <p style={{ color: 'var(--primary-200)', fontSize: 'var(--text-lg)', marginBottom: 'var(--spacing-8)' }}>
                            Join thousands of customers who trust us with their
                            financial needs. Registration takes less than 2 minutes.
                        </p>

                        <div>
                            <h4 style={{ color: 'var(--accent-300)', marginBottom: 'var(--spacing-4)' }}>
                                Benefits of Creating an Account
                            </h4>
                            <ul style={{ listStyle: 'none' }}>
                                {benefits.map((benefit, idx) => (
                                    <li key={idx} style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 'var(--spacing-3)',
                                        marginBottom: 'var(--spacing-3)',
                                        color: 'var(--primary-100)'
                                    }}>
                                        <Check size={18} style={{ color: 'var(--secondary-400)' }} />
                                        {benefit}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Right Side - Form */}
                    <div className="card" style={{ padding: 'var(--spacing-8)' }}>
                        <h2 style={{ marginBottom: 'var(--spacing-2)', textAlign: 'center' }}>Sign Up</h2>
                        <p style={{ color: 'var(--neutral-500)', marginBottom: 'var(--spacing-6)', textAlign: 'center' }}>
                            Create your account to get started
                        </p>

                        {error && (
                            <div style={{
                                padding: 'var(--spacing-4)',
                                background: 'var(--error)',
                                color: 'white',
                                borderRadius: 'var(--radius-lg)',
                                marginBottom: 'var(--spacing-6)',
                                textAlign: 'center'
                            }}>
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
                                <div className="form-group">
                                    <label className="form-label">First Name</label>
                                    <div style={{ position: 'relative' }}>
                                        <User size={20} style={{
                                            position: 'absolute',
                                            left: 'var(--spacing-4)',
                                            top: '50%',
                                            transform: 'translateY(-50%)',
                                            color: 'var(--neutral-400)'
                                        }} />
                                        <input
                                            type="text"
                                            name="firstName"
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="First name"
                                            style={{ paddingLeft: 'var(--spacing-12)' }}
                                            required
                                        />
                                    </div>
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
                                <div style={{ position: 'relative' }}>
                                    <Mail size={20} style={{
                                        position: 'absolute',
                                        left: 'var(--spacing-4)',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        color: 'var(--neutral-400)'
                                    }} />
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="form-input"
                                        placeholder="you@example.com"
                                        style={{ paddingLeft: 'var(--spacing-12)' }}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Phone Number</label>
                                <div style={{ position: 'relative' }}>
                                    <Phone size={20} style={{
                                        position: 'absolute',
                                        left: 'var(--spacing-4)',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        color: 'var(--neutral-400)'
                                    }} />
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="form-input"
                                        placeholder="10 digit mobile number"
                                        style={{ paddingLeft: 'var(--spacing-12)' }}
                                        pattern="[6-9][0-9]{9}"
                                        required
                                    />
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
                                <div className="form-group">
                                    <label className="form-label">Password</label>
                                    <div style={{ position: 'relative' }}>
                                        <Lock size={20} style={{
                                            position: 'absolute',
                                            left: 'var(--spacing-4)',
                                            top: '50%',
                                            transform: 'translateY(-50%)',
                                            color: 'var(--neutral-400)'
                                        }} />
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            name="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="Min 8 characters"
                                            style={{ paddingLeft: 'var(--spacing-12)' }}
                                            minLength={8}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Confirm Password</label>
                                    <div style={{ position: 'relative' }}>
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            name="confirmPassword"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="Re-enter password"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            style={{
                                                position: 'absolute',
                                                right: 'var(--spacing-4)',
                                                top: '50%',
                                                transform: 'translateY(-50%)',
                                                background: 'none',
                                                border: 'none',
                                                cursor: 'pointer',
                                                color: 'var(--neutral-400)'
                                            }}
                                        >
                                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div style={{ marginBottom: 'var(--spacing-6)' }}>
                                <label style={{
                                    display: 'flex',
                                    alignItems: 'flex-start',
                                    gap: 'var(--spacing-2)',
                                    cursor: 'pointer'
                                }}>
                                    <input
                                        type="checkbox"
                                        checked={agreeTerms}
                                        onChange={(e) => setAgreeTerms(e.target.checked)}
                                        style={{ marginTop: '4px' }}
                                    />
                                    <span style={{ fontSize: 'var(--text-sm)', color: 'var(--neutral-600)' }}>
                                        I agree to the{' '}
                                        <Link to="/terms" style={{ textDecoration: 'underline' }}>Terms & Conditions</Link>
                                        {' '}and{' '}
                                        <Link to="/privacy" style={{ textDecoration: 'underline' }}>Privacy Policy</Link>
                                    </span>
                                </label>
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary btn-lg"
                                style={{ width: '100%' }}
                                disabled={isLoading}
                            >
                                {isLoading ? 'Creating Account...' : 'Create Account'}
                                <ArrowRight size={20} />
                            </button>
                        </form>

                        <p style={{
                            textAlign: 'center',
                            marginTop: 'var(--spacing-6)',
                            marginBottom: 0,
                            color: 'var(--neutral-600)'
                        }}>
                            Already have an account?{' '}
                            <Link to="/login" style={{ fontWeight: '600' }}>
                                Sign In
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default RegisterPage
