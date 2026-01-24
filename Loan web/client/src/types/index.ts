// User Profile
export interface Profile {
    id: string
    first_name: string
    last_name: string
    phone: string | null
    role: 'customer' | 'admin'
    kyc_status: 'pending' | 'submitted' | 'verified' | 'rejected'
    pan_number: string | null
    aadhaar_number: string | null
    address: Address | null
    date_of_birth: string | null
    documents: Document[]
    created_at: string
    updated_at: string
}

export interface Address {
    street: string
    city: string
    state: string
    pincode: string
}

export interface Document {
    type: 'pan' | 'aadhaar' | 'income_proof' | 'address_proof' | 'bank_statement' | 'salary_slip' | 'itr' | 'business_proof'
    url: string
    verified: boolean
    uploaded_at: string
}

// Loan Product
export interface LoanProduct {
    id: string
    name: string
    type: 'personal' | 'business' | 'home' | 'education' | 'vehicle' | 'gold'
    description: string
    short_description: string | null
    min_amount: number
    max_amount: number
    interest_rate_min: number
    interest_rate_max: number
    processing_fee: number
    min_tenure: number
    max_tenure: number
    eligibility: Eligibility | null
    features: string[]
    required_documents: string[]
    icon: string | null
    is_active: boolean
    created_at: string
}

export interface Eligibility {
    min_age: number
    max_age: number
    min_income: number
    employment_type: string[]
    min_credit_score: number
}

// Loan Application
export interface LoanApplication {
    id: string
    application_id: string
    user_id: string
    loan_product_id: string
    loan_type: string
    amount: number
    tenure: number
    purpose: string
    status: 'draft' | 'submitted' | 'under_review' | 'documents_required' | 'approved' | 'rejected' | 'disbursed' | 'closed'
    interest_rate: number | null
    emi: number | null
    total_payable: number | null
    total_interest: number | null
    employment: Employment | null
    bank_details: BankDetails | null
    documents: Document[]
    admin_notes: AdminNote[]
    rejection_reason: string | null
    disbursement: Disbursement | null
    timeline: TimelineEntry[]
    submitted_at: string | null
    approved_at: string | null
    rejected_at: string | null
    disbursed_at: string | null
    created_at: string
    updated_at: string
    // Joined data
    loan_product?: LoanProduct
    profile?: Profile
}

export interface Employment {
    type: 'salaried' | 'self-employed' | 'business' | 'professional'
    company_name: string
    designation: string
    monthly_income: number
    years_of_experience: number
}

export interface BankDetails {
    bank_name: string
    account_number: string
    ifsc_code: string
    account_type: 'savings' | 'current'
}

export interface AdminNote {
    note: string
    added_by: string
    added_at: string
}

export interface Disbursement {
    amount: number
    date: string
    transaction_id: string
    bank_account: string
}

export interface TimelineEntry {
    status: string
    note: string
    updated_by: string
    updated_at: string
}

// Transaction
export interface Transaction {
    id: string
    user_id: string
    loan_application_id: string
    transaction_id: string
    type: 'disbursement' | 'emi_payment' | 'processing_fee' | 'penalty' | 'refund'
    amount: number
    status: 'pending' | 'completed' | 'failed' | 'refunded'
    payment_method: 'bank_transfer' | 'upi' | 'netbanking' | 'debit_card' | 'auto_debit' | null
    razorpay_payment_id: string | null
    razorpay_order_id: string | null
    bank_reference: string | null
    emi_number: number | null
    due_date: string | null
    paid_date: string | null
    late_fee: number
    remarks: string | null
    created_at: string
}

// Auth User type for context
export interface AuthUser {
    id: string
    email: string
    profile: Profile | null
}

// Form data types
export interface LoginFormData {
    email: string
    password: string
}

export interface RegisterFormData {
    firstName: string
    lastName: string
    email: string
    phone: string
    password: string
    confirmPassword?: string
}

export interface LoanApplicationFormData {
    loanProductId: string
    loanType: string
    amount: number
    tenure: number
    purpose: string
    employment: Employment
    bankDetails: BankDetails
}
