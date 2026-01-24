const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const LoanApplication = require('../models/LoanApplication');
const LoanProduct = require('../models/LoanProduct');
const { protect } = require('../middleware/auth');

// @route   GET /api/loans/products
// @desc    Get all active loan products
// @access  Public
router.get('/products', async (req, res) => {
    try {
        const products = await LoanProduct.find({ isActive: true }).sort('type');

        res.json({
            success: true,
            count: products.length,
            data: products
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch loan products',
            error: error.message
        });
    }
});

// @route   GET /api/loans/products/:id
// @desc    Get single loan product
// @access  Public
router.get('/products/:id', async (req, res) => {
    try {
        const product = await LoanProduct.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Loan product not found'
            });
        }

        res.json({
            success: true,
            data: product
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch loan product',
            error: error.message
        });
    }
});

// @route   POST /api/loans/calculate-emi
// @desc    Calculate EMI for given parameters
// @access  Public
router.post('/calculate-emi', [
    body('amount').isNumeric().withMessage('Amount must be a number'),
    body('rate').isNumeric().withMessage('Interest rate must be a number'),
    body('tenure').isNumeric().withMessage('Tenure must be a number')
], (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            errors: errors.array().map(err => err.msg)
        });
    }

    const { amount, rate, tenure } = req.body;
    const principal = parseFloat(amount);
    const monthlyRate = parseFloat(rate) / 12 / 100;
    const months = parseInt(tenure);

    let emi, totalPayable, totalInterest;

    if (monthlyRate === 0) {
        emi = principal / months;
    } else {
        emi = principal * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1);
    }

    totalPayable = emi * months;
    totalInterest = totalPayable - principal;

    // Generate amortization schedule
    const schedule = [];
    let balance = principal;

    for (let i = 1; i <= months; i++) {
        const interestPayment = balance * monthlyRate;
        const principalPayment = emi - interestPayment;
        balance -= principalPayment;

        schedule.push({
            month: i,
            emi: Math.round(emi),
            principal: Math.round(principalPayment),
            interest: Math.round(interestPayment),
            balance: Math.max(0, Math.round(balance))
        });
    }

    res.json({
        success: true,
        data: {
            emi: Math.round(emi),
            totalPayable: Math.round(totalPayable),
            totalInterest: Math.round(totalInterest),
            principal: principal,
            rate: parseFloat(rate),
            tenure: months,
            schedule: schedule.slice(0, 12) // Return first 12 months for preview
        }
    });
});

// @route   POST /api/loans/check-eligibility
// @desc    Check loan eligibility
// @access  Public
router.post('/check-eligibility', [
    body('age').isNumeric().withMessage('Age is required'),
    body('income').isNumeric().withMessage('Monthly income is required'),
    body('loanAmount').isNumeric().withMessage('Loan amount is required'),
    body('employmentType').notEmpty().withMessage('Employment type is required')
], (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            errors: errors.array().map(err => err.msg)
        });
    }

    const { age, income, loanAmount, employmentType, existingEmi = 0 } = req.body;

    // Basic eligibility calculation
    const minAge = 21;
    const maxAge = 60;
    const minIncome = 25000;
    const maxLoanMultiplier = 20; // Max loan = 20x monthly income
    const maxEmiToIncome = 0.5; // EMI should not exceed 50% of income

    const issues = [];
    let eligible = true;
    let maxEligibleAmount = 0;

    // Age check
    if (age < minAge) {
        issues.push(`Minimum age requirement is ${minAge} years`);
        eligible = false;
    }
    if (age > maxAge) {
        issues.push(`Maximum age limit is ${maxAge} years`);
        eligible = false;
    }

    // Income check
    if (income < minIncome) {
        issues.push(`Minimum monthly income requirement is ₹${minIncome.toLocaleString('en-IN')}`);
        eligible = false;
    }

    // Calculate max eligible amount based on income
    const availableForEmi = (income * maxEmiToIncome) - existingEmi;

    if (availableForEmi > 0) {
        // Assuming 12% interest rate and 5 year tenure for calculation
        const rate = 12 / 12 / 100;
        const tenure = 60;
        maxEligibleAmount = Math.round(availableForEmi * (Math.pow(1 + rate, tenure) - 1) / (rate * Math.pow(1 + rate, tenure)));
        maxEligibleAmount = Math.min(maxEligibleAmount, income * maxLoanMultiplier);
    }

    if (loanAmount > maxEligibleAmount) {
        issues.push(`Maximum eligible loan amount is ₹${maxEligibleAmount.toLocaleString('en-IN')}`);
        eligible = false;
    }

    res.json({
        success: true,
        data: {
            eligible,
            maxEligibleAmount,
            issues,
            recommendations: eligible ? [
                'Complete KYC verification for faster processing',
                'Keep all income documents ready',
                'Maintain a good credit score (650+)'
            ] : [
                'Consider applying with a co-applicant',
                'Reduce existing EMI obligations',
                'Apply for a lower loan amount'
            ]
        }
    });
});

// @route   POST /api/loans/apply
// @desc    Submit a new loan application
// @access  Private
router.post('/apply', protect, [
    body('loanType').notEmpty().withMessage('Loan type is required'),
    body('amount').isNumeric().withMessage('Loan amount is required'),
    body('tenure').isNumeric().withMessage('Tenure is required'),
    body('purpose').notEmpty().withMessage('Loan purpose is required')
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            errors: errors.array().map(err => err.msg)
        });
    }

    try {
        const { loanType, amount, tenure, purpose, employment, bankDetails } = req.body;

        // Find loan product
        const product = await LoanProduct.findOne({ type: loanType, isActive: true });

        if (!product) {
            return res.status(400).json({
                success: false,
                message: 'Invalid loan type'
            });
        }

        // Validate amount and tenure
        if (amount < product.minAmount || amount > product.maxAmount) {
            return res.status(400).json({
                success: false,
                message: `Loan amount must be between ₹${product.minAmount.toLocaleString('en-IN')} and ₹${product.maxAmount.toLocaleString('en-IN')}`
            });
        }

        if (tenure < product.minTenure || tenure > product.maxTenure) {
            return res.status(400).json({
                success: false,
                message: `Tenure must be between ${product.minTenure} and ${product.maxTenure} months`
            });
        }

        // Calculate interest rate (using mid-point for now)
        const interestRate = (product.interestRate.min + product.interestRate.max) / 2;

        // Create application
        const application = new LoanApplication({
            user: req.user.id,
            loanProduct: product._id,
            loanType,
            amount,
            tenure,
            purpose,
            interestRate,
            employment,
            bankDetails,
            status: 'submitted',
            submittedAt: new Date(),
            timeline: [{
                status: 'submitted',
                note: 'Application submitted successfully',
                updatedAt: new Date()
            }]
        });

        // Calculate EMI
        application.calculateEMI();

        await application.save();

        res.status(201).json({
            success: true,
            message: 'Loan application submitted successfully',
            data: {
                applicationId: application.applicationId,
                loanType: application.loanType,
                amount: application.amount,
                tenure: application.tenure,
                emi: application.emi,
                interestRate: application.interestRate,
                status: application.status
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to submit application',
            error: error.message
        });
    }
});

// @route   GET /api/loans/my-applications
// @desc    Get user's loan applications
// @access  Private
router.get('/my-applications', protect, async (req, res) => {
    try {
        const applications = await LoanApplication.find({ user: req.user.id })
            .populate('loanProduct', 'name type')
            .sort('-createdAt');

        res.json({
            success: true,
            count: applications.length,
            data: applications
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch applications',
            error: error.message
        });
    }
});

// @route   GET /api/loans/application/:id
// @desc    Get single application details
// @access  Private
router.get('/application/:id', protect, async (req, res) => {
    try {
        const application = await LoanApplication.findOne({
            _id: req.params.id,
            user: req.user.id
        }).populate('loanProduct');

        if (!application) {
            return res.status(404).json({
                success: false,
                message: 'Application not found'
            });
        }

        res.json({
            success: true,
            data: application
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch application',
            error: error.message
        });
    }
});

module.exports = router;
