import { useState, useEffect, ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
    LayoutDashboard,
    FileText,
    Clock,
    CheckCircle,
    XCircle,
    AlertCircle,
    Upload,
    Download,
    Eye,
    Plus,
    User,
    Bell,
    Settings,
    LogOut,
    ChevronRight,
    IndianRupee,
    Calendar,
    LucideIcon
} from 'lucide-react'

type ApplicationStatus = 'submitted' | 'under_review' | 'approved' | 'rejected' | 'disbursed'
type NotificationType = 'info' | 'success' | 'warning'

interface Application {
    id: string
    type: string
    amount: number
    status: ApplicationStatus
    date: string
    emi: number
}

interface Notification {
    id: number
    message: string
    time: string
    type: NotificationType
}

interface SidebarItem {
    id: string
    icon: LucideIcon
    label: string
}

interface StatusStyle {
    bg: string
    icon: LucideIcon
    text: string
}

const DashboardPage = () => {
    const { user, logout, isAuthenticated, loading } = useAuth()
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState<string>('overview')

    // Redirect if not authenticated
    useEffect(() => {
        if (!loading && !isAuthenticated) {
            navigate('/login')
        }
    }, [isAuthenticated, loading, navigate])

    // Sample data (would come from API in real app)
    const applications: Application[] = [
        {
            id: 'RDF2401001',
            type: 'Personal Loan',
            amount: 500000,
            status: 'under_review',
            date: '2024-01-10',
            emi: 16500
        },
        {
            id: 'RDF2312045',
            type: 'Business Loan',
            amount: 1500000,
            status: 'approved',
            date: '2023-12-15',
            emi: 42000
        },
        {
            id: 'RDF2311032',
            type: 'Vehicle Loan',
            amount: 800000,
            status: 'disbursed',
            date: '2023-11-20',
            emi: 18500
        }
    ]

    const notifications: Notification[] = [
        { id: 1, message: 'Your personal loan application is under review', time: '2 hours ago', type: 'info' },
        { id: 2, message: 'Document verification completed for RDF2312045', time: '1 day ago', type: 'success' },
        { id: 3, message: 'EMI payment reminder for next month', time: '3 days ago', type: 'warning' }
    ]

    const getStatusBadge = (status: ApplicationStatus): ReactNode => {
        const styles: Record<ApplicationStatus, StatusStyle> = {
            submitted: { bg: 'var(--info)', icon: Clock, text: 'Submitted' },
            under_review: { bg: 'var(--warning)', icon: AlertCircle, text: 'Under Review' },
            approved: { bg: 'var(--success)', icon: CheckCircle, text: 'Approved' },
            rejected: { bg: 'var(--error)', icon: XCircle, text: 'Rejected' },
            disbursed: { bg: 'var(--primary-600)', icon: CheckCircle, text: 'Disbursed' }
        }

        const style = styles[status]
        const Icon = style.icon

        return (
            <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 'var(--spacing-1)',
                padding: 'var(--spacing-1) var(--spacing-3)',
                background: style.bg,
                color: 'white',
                borderRadius: 'var(--radius-full)',
                fontSize: 'var(--text-xs)',
                fontWeight: '600'
            }}>
                <Icon size={12} />
                {style.text}
            </span>
        )
    }

    const formatCurrency = (amount: number): string => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(amount)
    }

    if (loading) {
        return (
            <div style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                Loading...
            </div>
        )
    }

    const sidebarItems: SidebarItem[] = [
        { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
        { id: 'applications', icon: FileText, label: 'My Applications' },
        { id: 'documents', icon: Upload, label: 'Documents' },
        { id: 'payments', icon: IndianRupee, label: 'Payments' },
        { id: 'profile', icon: User, label: 'Profile' },
        { id: 'settings', icon: Settings, label: 'Settings' }
    ]

    return (
        <section style={{
            minHeight: '100vh',
            background: 'var(--neutral-100)',
            paddingTop: '80px'
        }}>
            <div style={{ display: 'flex' }}>
                {/* Sidebar */}
                <aside style={{
                    width: '260px',
                    background: 'white',
                    minHeight: 'calc(100vh - 80px)',
                    borderRight: '1px solid var(--neutral-200)',
                    padding: 'var(--spacing-6)',
                    position: 'sticky',
                    top: '80px'
                }}>
                    {/* User Info */}
                    <div style={{
                        padding: 'var(--spacing-4)',
                        background: 'var(--primary-50)',
                        borderRadius: 'var(--radius-xl)',
                        marginBottom: 'var(--spacing-6)'
                    }}>
                        <div style={{
                            width: '50px',
                            height: '50px',
                            background: 'linear-gradient(135deg, var(--primary-600), var(--primary-800))',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontWeight: '700',
                            marginBottom: 'var(--spacing-3)'
                        }}>
                            {user?.firstName?.[0] || 'U'}{user?.lastName?.[0] || ''}
                        </div>
                        <h5 style={{ marginBottom: 0 }}>{user?.firstName || 'User'} {user?.lastName || ''}</h5>
                        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--neutral-500)', margin: 0 }}>
                            {user?.email || 'user@example.com'}
                        </p>
                    </div>

                    {/* Navigation */}
                    <nav>
                        {sidebarItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 'var(--spacing-3)',
                                    width: '100%',
                                    padding: 'var(--spacing-3) var(--spacing-4)',
                                    background: activeTab === item.id ? 'var(--primary-50)' : 'transparent',
                                    border: 'none',
                                    borderRadius: 'var(--radius-lg)',
                                    color: activeTab === item.id ? 'var(--primary-700)' : 'var(--neutral-600)',
                                    fontWeight: activeTab === item.id ? '600' : '500',
                                    cursor: 'pointer',
                                    marginBottom: 'var(--spacing-1)',
                                    textAlign: 'left',
                                    transition: 'all var(--transition-fast)'
                                }}
                            >
                                <item.icon size={20} />
                                {item.label}
                            </button>
                        ))}
                    </nav>

                    <hr style={{ border: 'none', borderTop: '1px solid var(--neutral-200)', margin: 'var(--spacing-6) 0' }} />

                    <button
                        onClick={logout}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 'var(--spacing-3)',
                            width: '100%',
                            padding: 'var(--spacing-3) var(--spacing-4)',
                            background: 'transparent',
                            border: 'none',
                            borderRadius: 'var(--radius-lg)',
                            color: 'var(--error)',
                            fontWeight: '500',
                            cursor: 'pointer',
                            textAlign: 'left'
                        }}
                    >
                        <LogOut size={20} />
                        Logout
                    </button>
                </aside>

                {/* Main Content */}
                <main style={{ flex: 1, padding: 'var(--spacing-8)' }}>
                    {/* Page Header */}
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 'var(--spacing-8)'
                    }}>
                        <div>
                            <h2 style={{ marginBottom: 'var(--spacing-1)' }}>
                                Welcome back, {user?.firstName || 'User'}!
                            </h2>
                            <p style={{ color: 'var(--neutral-500)', margin: 0 }}>
                                Here's an overview of your loan applications
                            </p>
                        </div>
                        <Link to="/apply" className="btn btn-primary">
                            <Plus size={18} />
                            New Application
                        </Link>
                    </div>

                    {/* Overview Stats */}
                    {activeTab === 'overview' && (
                        <>
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(4, 1fr)',
                                gap: 'var(--spacing-6)',
                                marginBottom: 'var(--spacing-8)'
                            }}>
                                <div className="card" style={{ padding: 'var(--spacing-6)' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                        <div>
                                            <p style={{ color: 'var(--neutral-500)', margin: 0, fontSize: 'var(--text-sm)' }}>
                                                Total Applications
                                            </p>
                                            <h3 style={{ margin: 'var(--spacing-2) 0 0' }}>3</h3>
                                        </div>
                                        <div style={{
                                            width: '48px',
                                            height: '48px',
                                            background: 'var(--primary-100)',
                                            borderRadius: 'var(--radius-lg)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'var(--primary-600)'
                                        }}>
                                            <FileText size={24} />
                                        </div>
                                    </div>
                                </div>

                                <div className="card" style={{ padding: 'var(--spacing-6)' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                        <div>
                                            <p style={{ color: 'var(--neutral-500)', margin: 0, fontSize: 'var(--text-sm)' }}>
                                                Active Loans
                                            </p>
                                            <h3 style={{ margin: 'var(--spacing-2) 0 0' }}>2</h3>
                                        </div>
                                        <div style={{
                                            width: '48px',
                                            height: '48px',
                                            background: 'var(--secondary-100)',
                                            borderRadius: 'var(--radius-lg)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'var(--secondary-600)'
                                        }}>
                                            <CheckCircle size={24} />
                                        </div>
                                    </div>
                                </div>

                                <div className="card" style={{ padding: 'var(--spacing-6)' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                        <div>
                                            <p style={{ color: 'var(--neutral-500)', margin: 0, fontSize: 'var(--text-sm)' }}>
                                                Total Disbursed
                                            </p>
                                            <h3 style={{ margin: 'var(--spacing-2) 0 0' }}>₹23L</h3>
                                        </div>
                                        <div style={{
                                            width: '48px',
                                            height: '48px',
                                            background: 'var(--accent-100)',
                                            borderRadius: 'var(--radius-lg)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'var(--accent-600)'
                                        }}>
                                            <IndianRupee size={24} />
                                        </div>
                                    </div>
                                </div>

                                <div className="card" style={{ padding: 'var(--spacing-6)' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                        <div>
                                            <p style={{ color: 'var(--neutral-500)', margin: 0, fontSize: 'var(--text-sm)' }}>
                                                Monthly EMI
                                            </p>
                                            <h3 style={{ margin: 'var(--spacing-2) 0 0' }}>₹60.5K</h3>
                                        </div>
                                        <div style={{
                                            width: '48px',
                                            height: '48px',
                                            background: 'var(--primary-100)',
                                            borderRadius: 'var(--radius-lg)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'var(--primary-600)'
                                        }}>
                                            <Calendar size={24} />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Recent Applications */}
                            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--spacing-6)' }}>
                                <div className="card" style={{ padding: 'var(--spacing-6)' }}>
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        marginBottom: 'var(--spacing-6)'
                                    }}>
                                        <h4 style={{ margin: 0 }}>Recent Applications</h4>
                                        <button
                                            onClick={() => setActiveTab('applications')}
                                            style={{
                                                background: 'none',
                                                border: 'none',
                                                color: 'var(--primary-600)',
                                                cursor: 'pointer',
                                                fontSize: 'var(--text-sm)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 'var(--spacing-1)'
                                            }}
                                        >
                                            View All <ChevronRight size={16} />
                                        </button>
                                    </div>

                                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                        <thead>
                                            <tr style={{ borderBottom: '1px solid var(--neutral-200)' }}>
                                                <th style={{ textAlign: 'left', padding: 'var(--spacing-3)', color: 'var(--neutral-500)', fontWeight: '500', fontSize: 'var(--text-sm)' }}>ID</th>
                                                <th style={{ textAlign: 'left', padding: 'var(--spacing-3)', color: 'var(--neutral-500)', fontWeight: '500', fontSize: 'var(--text-sm)' }}>Type</th>
                                                <th style={{ textAlign: 'left', padding: 'var(--spacing-3)', color: 'var(--neutral-500)', fontWeight: '500', fontSize: 'var(--text-sm)' }}>Amount</th>
                                                <th style={{ textAlign: 'left', padding: 'var(--spacing-3)', color: 'var(--neutral-500)', fontWeight: '500', fontSize: 'var(--text-sm)' }}>Status</th>
                                                <th style={{ textAlign: 'right', padding: 'var(--spacing-3)', color: 'var(--neutral-500)', fontWeight: '500', fontSize: 'var(--text-sm)' }}>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {applications.map((app) => (
                                                <tr key={app.id} style={{ borderBottom: '1px solid var(--neutral-100)' }}>
                                                    <td style={{ padding: 'var(--spacing-4)', fontWeight: '600', color: 'var(--primary-700)' }}>{app.id}</td>
                                                    <td style={{ padding: 'var(--spacing-4)', color: 'var(--neutral-700)' }}>{app.type}</td>
                                                    <td style={{ padding: 'var(--spacing-4)', color: 'var(--neutral-700)' }}>{formatCurrency(app.amount)}</td>
                                                    <td style={{ padding: 'var(--spacing-4)' }}>{getStatusBadge(app.status)}</td>
                                                    <td style={{ padding: 'var(--spacing-4)', textAlign: 'right' }}>
                                                        <button style={{
                                                            background: 'none',
                                                            border: 'none',
                                                            color: 'var(--primary-600)',
                                                            cursor: 'pointer'
                                                        }}>
                                                            <Eye size={18} />
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                {/* Notifications */}
                                <div className="card" style={{ padding: 'var(--spacing-6)' }}>
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        marginBottom: 'var(--spacing-5)'
                                    }}>
                                        <h4 style={{ margin: 0 }}>Notifications</h4>
                                        <Bell size={20} style={{ color: 'var(--neutral-400)' }} />
                                    </div>

                                    {notifications.map((notif) => (
                                        <div key={notif.id} style={{
                                            padding: 'var(--spacing-4)',
                                            background: 'var(--neutral-50)',
                                            borderRadius: 'var(--radius-lg)',
                                            marginBottom: 'var(--spacing-3)',
                                            borderLeft: `3px solid ${notif.type === 'success' ? 'var(--success)' :
                                                notif.type === 'warning' ? 'var(--warning)' : 'var(--info)'
                                                }`
                                        }}>
                                            <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--neutral-700)' }}>
                                                {notif.message}
                                            </p>
                                            <p style={{ margin: 'var(--spacing-1) 0 0', fontSize: 'var(--text-xs)', color: 'var(--neutral-400)' }}>
                                                {notif.time}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}

                    {/* Applications Tab */}
                    {activeTab === 'applications' && (
                        <div className="card" style={{ padding: 'var(--spacing-6)' }}>
                            <h4 style={{ marginBottom: 'var(--spacing-6)' }}>All Applications</h4>

                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ borderBottom: '2px solid var(--neutral-200)' }}>
                                        <th style={{ textAlign: 'left', padding: 'var(--spacing-4)', color: 'var(--neutral-500)', fontWeight: '600' }}>Application ID</th>
                                        <th style={{ textAlign: 'left', padding: 'var(--spacing-4)', color: 'var(--neutral-500)', fontWeight: '600' }}>Loan Type</th>
                                        <th style={{ textAlign: 'left', padding: 'var(--spacing-4)', color: 'var(--neutral-500)', fontWeight: '600' }}>Amount</th>
                                        <th style={{ textAlign: 'left', padding: 'var(--spacing-4)', color: 'var(--neutral-500)', fontWeight: '600' }}>EMI</th>
                                        <th style={{ textAlign: 'left', padding: 'var(--spacing-4)', color: 'var(--neutral-500)', fontWeight: '600' }}>Date</th>
                                        <th style={{ textAlign: 'left', padding: 'var(--spacing-4)', color: 'var(--neutral-500)', fontWeight: '600' }}>Status</th>
                                        <th style={{ textAlign: 'right', padding: 'var(--spacing-4)', color: 'var(--neutral-500)', fontWeight: '600' }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {applications.map((app) => (
                                        <tr key={app.id} style={{ borderBottom: '1px solid var(--neutral-100)' }}>
                                            <td style={{ padding: 'var(--spacing-4)', fontWeight: '600', color: 'var(--primary-700)' }}>{app.id}</td>
                                            <td style={{ padding: 'var(--spacing-4)', color: 'var(--neutral-700)' }}>{app.type}</td>
                                            <td style={{ padding: 'var(--spacing-4)', color: 'var(--neutral-700)' }}>{formatCurrency(app.amount)}</td>
                                            <td style={{ padding: 'var(--spacing-4)', color: 'var(--neutral-700)' }}>{formatCurrency(app.emi)}</td>
                                            <td style={{ padding: 'var(--spacing-4)', color: 'var(--neutral-500)' }}>{app.date}</td>
                                            <td style={{ padding: 'var(--spacing-4)' }}>{getStatusBadge(app.status)}</td>
                                            <td style={{ padding: 'var(--spacing-4)', textAlign: 'right' }}>
                                                <button className="btn btn-secondary btn-sm" style={{ marginRight: 'var(--spacing-2)' }}>
                                                    <Eye size={16} /> View
                                                </button>
                                                <button className="btn btn-secondary btn-sm">
                                                    <Download size={16} /> Download
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* Other Tabs Placeholder */}
                    {['documents', 'payments', 'profile', 'settings'].includes(activeTab) && (
                        <div className="card" style={{
                            padding: 'var(--spacing-12)',
                            textAlign: 'center',
                            color: 'var(--neutral-500)'
                        }}>
                            <h4 style={{ marginBottom: 'var(--spacing-2)' }}>
                                {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
                            </h4>
                            <p>This section is under development. Coming soon!</p>
                        </div>
                    )}
                </main>
            </div>
        </section>
    )
}

export default DashboardPage
