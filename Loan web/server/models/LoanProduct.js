const mongoose = require('mongoose');

const loanProductSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    type: {
        type: String,
        enum: ['personal', 'business', 'home', 'education', 'vehicle', 'gold'],
        required: true
    },
    description: {
        type: String,
        required: true
    },
    shortDescription: {
        type: String,
        maxlength: 200
    },
    minAmount: {
        type: Number,
        required: true
    },
    maxAmount: {
        type: Number,
        required: true
    },
    interestRate: {
        min: { type: Number, required: true },
        max: { type: Number, required: true }
    },
    processingFee: {
        type: Number, // Percentage
        default: 1
    },
    minTenure: {
        type: Number, // In months
        required: true
    },
    maxTenure: {
        type: Number, // In months
        required: true
    },
    eligibility: {
        minAge: { type: Number, default: 21 },
        maxAge: { type: Number, default: 60 },
        minIncome: { type: Number, default: 25000 },
        employmentType: [{ type: String, enum: ['salaried', 'self-employed', 'business', 'professional'] }],
        minCreditScore: { type: Number, default: 650 }
    },
    features: [String],
    requiredDocuments: [String],
    icon: String,
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('LoanProduct', loanProductSchema);
