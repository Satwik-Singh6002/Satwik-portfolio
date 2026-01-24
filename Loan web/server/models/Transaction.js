const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    loanApplication: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'LoanApplication',
        required: true
    },
    transactionId: {
        type: String,
        unique: true,
        required: true
    },
    type: {
        type: String,
        enum: ['disbursement', 'emi_payment', 'processing_fee', 'penalty', 'refund'],
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'completed', 'failed', 'refunded'],
        default: 'pending'
    },
    paymentMethod: {
        type: String,
        enum: ['bank_transfer', 'upi', 'netbanking', 'debit_card', 'auto_debit'],
    },
    razorpayPaymentId: String,
    razorpayOrderId: String,
    razorpaySignature: String,
    bankReference: String,
    emiNumber: Number,
    dueDate: Date,
    paidDate: Date,
    lateFee: { type: Number, default: 0 },
    remarks: String
}, {
    timestamps: true
});

// Generate transaction ID
transactionSchema.pre('save', async function (next) {
    if (!this.transactionId) {
        const date = new Date();
        const timestamp = date.getTime().toString().slice(-8);
        const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
        this.transactionId = `TXN${timestamp}${random}`;
    }
    next();
});

module.exports = mongoose.model('Transaction', transactionSchema);
