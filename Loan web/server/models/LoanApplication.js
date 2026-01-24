const mongoose = require('mongoose');

const loanApplicationSchema = new mongoose.Schema({
    applicationId: {
        type: String,
        unique: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    loanProduct: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'LoanProduct',
        required: true
    },
    loanType: {
        type: String,
        enum: ['personal', 'business', 'home', 'education', 'vehicle', 'gold'],
        required: true
    },
    amount: {
        type: Number,
        required: [true, 'Loan amount is required'],
        min: 10000
    },
    tenure: {
        type: Number, // In months
        required: [true, 'Loan tenure is required'],
        min: 6,
        max: 360
    },
    purpose: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['draft', 'submitted', 'under_review', 'documents_required', 'approved', 'rejected', 'disbursed', 'closed'],
        default: 'draft'
    },
    interestRate: Number,
    emi: Number,
    totalPayable: Number,
    totalInterest: Number,

    // Employment Details
    employment: {
        type: { type: String, enum: ['salaried', 'self-employed', 'business', 'professional'] },
        companyName: String,
        designation: String,
        monthlyIncome: Number,
        yearsOfExperience: Number
    },

    // Bank Details
    bankDetails: {
        bankName: String,
        accountNumber: String,
        ifscCode: String,
        accountType: { type: String, enum: ['savings', 'current'] }
    },

    // Documents
    documents: [{
        type: {
            type: String,
            enum: ['pan', 'aadhaar', 'income_proof', 'address_proof', 'bank_statement', 'salary_slip', 'itr', 'business_proof']
        },
        fileName: String,
        url: String,
        verified: { type: Boolean, default: false },
        verifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        uploadedAt: { type: Date, default: Date.now }
    }],

    // Admin Notes
    adminNotes: [{
        note: String,
        addedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        addedAt: { type: Date, default: Date.now }
    }],

    // Rejection Reason
    rejectionReason: String,

    // Disbursement Details
    disbursement: {
        amount: Number,
        date: Date,
        transactionId: String,
        bankAccount: String
    },

    // Timeline
    timeline: [{
        status: String,
        note: String,
        updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        updatedAt: { type: Date, default: Date.now }
    }],

    submittedAt: Date,
    approvedAt: Date,
    rejectedAt: Date,
    disbursedAt: Date
}, {
    timestamps: true
});

// Generate application ID before saving
loanApplicationSchema.pre('save', async function (next) {
    if (!this.applicationId) {
        const date = new Date();
        const year = date.getFullYear().toString().slice(-2);
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
        this.applicationId = `RDF${year}${month}${random}`;
    }
    next();
});

// Calculate EMI
loanApplicationSchema.methods.calculateEMI = function () {
    const principal = this.amount;
    const rate = this.interestRate / 12 / 100;
    const time = this.tenure;

    if (rate === 0) {
        this.emi = principal / time;
    } else {
        this.emi = Math.round(principal * rate * Math.pow(1 + rate, time) / (Math.pow(1 + rate, time) - 1));
    }

    this.totalPayable = this.emi * time;
    this.totalInterest = this.totalPayable - principal;

    return {
        emi: this.emi,
        totalPayable: this.totalPayable,
        totalInterest: this.totalInterest
    };
};

module.exports = mongoose.model('LoanApplication', loanApplicationSchema);
