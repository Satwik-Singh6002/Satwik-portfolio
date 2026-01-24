import { useState, FormEvent, ChangeEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Eye, EyeOff, Mail, Lock, ArrowRight } from 'lucide-react'

interface FormData {
    email: string
    password: string
}

const LoginPage = () => {
    const [formData, setFormData] = useState<FormData>({ email: '', password: '' })
    const [showPassword, setShowPassword] = useState<boolean>(false)
    const [error, setError] = useState<string>('')
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const { login } = useAuth()
    const navigate = useNavigate()

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
        setError('')
    }

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setIsLoading(true)
        setError('')

        const result = await login(formData.email, formData.password)

        setIsLoading(false)

        if (result.success) {
            navigate('/dashboard')
        } else {
            setError(result.message || 'Login failed')
        }
    }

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
                            Welcome Back
                        </h1>
                        <p style={{ color: 'var(--primary-200)', fontSize: 'var(--text-lg)', marginBottom: 'var(--spacing-8)' }}>
                            Sign in to access your dashboard, track your applications,
                            and manage your loans with ease.
                        </p>

                        <div style={{
                            padding: 'var(--spacing-6)',
                            background: 'rgba(255,255,255,0.1)',
                            borderRadius: 'var(--radius-xl)',
                            backdropFilter: 'blur(10px)'
                        }}>
                            <p style={{ color: 'var(--primary-100)', margin: 0, fontStyle: 'italic' }}>
                                "R.D. Fin Enterprises made my loan journey so smooth.
                                The entire process from application to disbursement was
                                incredibly fast and transparent."
                            </p>
                            <p style={{ color: 'var(--accent-300)', marginTop: 'var(--spacing-3)', marginBottom: 0, fontWeight: '600' }}>
                                — Rahul Sharma, Mumbai
                            </p>
                        </div>
                    </div>

                    {/* Right Side - Form */}
                    <div className="card" style={{ padding: 'var(--spacing-10)' }}>
                        <h2 style={{ marginBottom: 'var(--spacing-2)', textAlign: 'center' }}>Sign In</h2>
                        <p style={{ color: 'var(--neutral-500)', marginBottom: 'var(--spacing-8)', textAlign: 'center' }}>
                            Enter your credentials to access your account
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
                                        placeholder="Enter your password"
                                        style={{ paddingLeft: 'var(--spacing-12)', paddingRight: 'var(--spacing-12)' }}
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

                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                marginBottom: 'var(--spacing-6)'
                            }}>
                                <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', cursor: 'pointer' }}>
                                    <input type="checkbox" />
                                    <span style={{ fontSize: 'var(--text-sm)', color: 'var(--neutral-600)' }}>Remember me</span>
                                </label>
                                <Link to="/forgot-password" style={{ fontSize: 'var(--text-sm)' }}>
                                    Forgot Password?
                                </Link>
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary btn-lg"
                                style={{ width: '100%' }}
                                disabled={isLoading}
                            >
                                {isLoading ? 'Signing in...' : 'Sign In'}
                                <ArrowRight size={20} />
                            </button>
                        </form>

                        <p style={{
                            textAlign: 'center',
                            marginTop: 'var(--spacing-8)',
                            marginBottom: 0,
                            color: 'var(--neutral-600)'
                        }}>
                            Don't have an account?{' '}
                            <Link to="/register" style={{ fontWeight: '600' }}>
                                Create Account
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default LoginPage
