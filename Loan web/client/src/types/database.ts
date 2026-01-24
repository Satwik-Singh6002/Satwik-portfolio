export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            profiles: {
                Row: {
                    id: string
                    first_name: string
                    last_name: string
                    phone: string | null
                    role: string
                    kyc_status: string
                    pan_number: string | null
                    aadhaar_number: string | null
                    address: Json | null
                    date_of_birth: string | null
                    documents: Json
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id: string
                    first_name: string
                    last_name: string
                    phone?: string | null
                    role?: string
                    kyc_status?: string
                    pan_number?: string | null
                    aadhaar_number?: string | null
                    address?: Json | null
                    date_of_birth?: string | null
                    documents?: Json
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    first_name?: string
                    last_name?: string
                    phone?: string | null
                    role?: string
                    kyc_status?: string
                    pan_number?: string | null
                    aadhaar_number?: string | null
                    address?: Json | null
                    date_of_birth?: string | null
                    documents?: Json
                    created_at?: string
                    updated_at?: string
                }
            }
            loan_products: {
                Row: {
                    id: string
                    name: string
                    type: string
                    description: string
                    short_description: string | null
                    min_amount: number
                    max_amount: number
                    interest_rate_min: number
                    interest_rate_max: number
                    processing_fee: number
                    min_tenure: number
                    max_tenure: number
                    eligibility: Json | null
                    features: string[] | null
                    required_documents: string[] | null
                    icon: string | null
                    is_active: boolean
                    created_at: string
                }
                Insert: {
                    id?: string
                    name: string
                    type: string
                    description: string
                    short_description?: string | null
                    min_amount: number
                    max_amount: number
                    interest_rate_min: number
                    interest_rate_max: number
                    processing_fee?: number
                    min_tenure: number
                    max_tenure: number
                    eligibility?: Json | null
                    features?: string[] | null
                    required_documents?: string[] | null
                    icon?: string | null
                    is_active?: boolean
                    created_at?: string
                }
                Update: {
                    id?: string
                    name?: string
                    type?: string
                    description?: string
                    short_description?: string | null
                    min_amount?: number
                    max_amount?: number
                    interest_rate_min?: number
                    interest_rate_max?: number
                    processing_fee?: number
                    min_tenure?: number
                    max_tenure?: number
                    eligibility?: Json | null
                    features?: string[] | null
                    required_documents?: string[] | null
                    icon?: string | null
                    is_active?: boolean
                    created_at?: string
                }
            }
            loan_applications: {
                Row: {
                    id: string
                    application_id: string | null
                    user_id: string
                    loan_product_id: string
                    loan_type: string
                    amount: number
                    tenure: number
                    purpose: string
                    status: string
                    interest_rate: number | null
                    emi: number | null
                    total_payable: number | null
                    total_interest: number | null
                    employment: Json | null
                    bank_details: Json | null
                    documents: Json
                    admin_notes: Json
                    rejection_reason: string | null
                    disbursement: Json | null
                    timeline: Json
                    submitted_at: string | null
                    approved_at: string | null
                    rejected_at: string | null
                    disbursed_at: string | null
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id?: string
                    application_id?: string | null
                    user_id: string
                    loan_product_id: string
                    loan_type: string
                    amount: number
                    tenure: number
                    purpose: string
                    status?: string
                    interest_rate?: number | null
                    emi?: number | null
                    total_payable?: number | null
                    total_interest?: number | null
                    employment?: Json | null
                    bank_details?: Json | null
                    documents?: Json
                    admin_notes?: Json
                    rejection_reason?: string | null
                    disbursement?: Json | null
                    timeline?: Json
                    submitted_at?: string | null
                    approved_at?: string | null
                    rejected_at?: string | null
                    disbursed_at?: string | null
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    application_id?: string | null
                    user_id?: string
                    loan_product_id?: string
                    loan_type?: string
                    amount?: number
                    tenure?: number
                    purpose?: string
                    status?: string
                    interest_rate?: number | null
                    emi?: number | null
                    total_payable?: number | null
                    total_interest?: number | null
                    employment?: Json | null
                    bank_details?: Json | null
                    documents?: Json
                    admin_notes?: Json
                    rejection_reason?: string | null
                    disbursement?: Json | null
                    timeline?: Json
                    submitted_at?: string | null
                    approved_at?: string | null
                    rejected_at?: string | null
                    disbursed_at?: string | null
                    created_at?: string
                    updated_at?: string
                }
            }
            transactions: {
                Row: {
                    id: string
                    user_id: string
                    loan_application_id: string
                    transaction_id: string
                    type: string
                    amount: number
                    status: string
                    payment_method: string | null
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
                Insert: {
                    id?: string
                    user_id: string
                    loan_application_id: string
                    transaction_id: string
                    type: string
                    amount: number
                    status?: string
                    payment_method?: string | null
                    razorpay_payment_id?: string | null
                    razorpay_order_id?: string | null
                    bank_reference?: string | null
                    emi_number?: number | null
                    due_date?: string | null
                    paid_date?: string | null
                    late_fee?: number
                    remarks?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    user_id?: string
                    loan_application_id?: string
                    transaction_id?: string
                    type?: string
                    amount?: number
                    status?: string
                    payment_method?: string | null
                    razorpay_payment_id?: string | null
                    razorpay_order_id?: string | null
                    bank_reference?: string | null
                    emi_number?: number | null
                    due_date?: string | null
                    paid_date?: string | null
                    late_fee?: number
                    remarks?: string | null
                    created_at?: string
                }
            }
        }
        Views: {
            [_ in never]: never
        }
        Functions: {
            [_ in never]: never
        }
        Enums: {
            [_ in never]: never
        }
    }
}
