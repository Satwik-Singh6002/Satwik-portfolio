const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

// Load env vars
dotenv.config();

// Import models
const User = require('../models/User');
const LoanProduct = require('../models/LoanProduct');

// Connect to database
mongoose.connect(process.env.MONGODB_URI);

// Sample loan products
const loanProducts = [
    {
        name: 'Personal Loan',
        type: 'personal',
        description: 'Quick personal loans for your immediate financial needs. Whether it\'s for medical emergencies, travel, wedding, or any personal requirements, we\'ve got you covered with competitive interest rates and flexible repayment options.',
        shortDescription: 'Quick loans for personal needs with flexible repayment',
        minAmount: 50000,
        maxAmount: 2500000,
        interestRate: { min: 10.5, max: 18 },
        processingFee: 1.5,
        minTenure: 12,
        maxTenure: 60,
        eligibility: {
            minAge: 21,
            maxAge: 58,
            minIncome: 25000,
            employmentType: ['salaried', 'self-employed'],
            minCreditScore: 650
        },
        features: [
            'Instant approval in 24 hours',
            'Minimal documentation',
            'No collateral required',
            'Flexible tenure up to 5 years',
            'Pre-payment without penalty'
        ],
        requiredDocuments: [
            'PAN Card',
            'Aadhaar Card',
            'Latest 3 months salary slips',
            'Bank statements (6 months)',
            'Address proof'
        ],
        icon: 'user'
    },
    {
        name: 'Business Loan',
        type: 'business',
        description: 'Fuel your business growth with our tailored business loans. From working capital to expansion plans, equipment purchase to inventory management, we provide the financial backing your business needs.',
        shortDescription: 'Grow your business with customized loan solutions',
        minAmount: 100000,
        maxAmount: 7500000,
        interestRate: { min: 12, max: 24 },
        processingFee: 2,
        minTenure: 12,
        maxTenure: 84,
        eligibility: {
            minAge: 25,
            maxAge: 65,
            minIncome: 50000,
            employmentType: ['self-employed', 'business'],
            minCreditScore: 680
        },
        features: [
            'Collateral-free loans up to ₹50 Lakhs',
            'Quick disbursal within 48 hours',
            'Flexible repayment options',
            'No hidden charges',
            'Dedicated relationship manager'
        ],
        requiredDocuments: [
            'Business registration documents',
            'GST returns (last 12 months)',
            'Bank statements (12 months)',
            'ITR (last 2 years)',
            'KYC documents of proprietor/partners'
        ],
        icon: 'briefcase'
    },
    {
        name: 'Home Loan',
        type: 'home',
        description: 'Make your dream home a reality with our affordable home loans. Whether you\'re buying a new home, constructing, or renovating, our home loans come with attractive interest rates and long repayment tenure.',
        shortDescription: 'Affordable loans to own your dream home',
        minAmount: 500000,
        maxAmount: 50000000,
        interestRate: { min: 8.5, max: 11 },
        processingFee: 0.5,
        minTenure: 60,
        maxTenure: 360,
        eligibility: {
            minAge: 23,
            maxAge: 55,
            minIncome: 40000,
            employmentType: ['salaried', 'self-employed', 'business', 'professional'],
            minCreditScore: 700
        },
        features: [
            'Interest rates starting 8.5%',
            'Up to 90% of property value',
            'Tenure up to 30 years',
            'Balance transfer facility',
            'Tax benefits under Section 80C & 24'
        ],
        requiredDocuments: [
            'Property documents',
            'Sale agreement',
            'KYC documents',
            'Income proof (salary slips/ITR)',
            'Bank statements (6 months)',
            'Property valuation report'
        ],
        icon: 'home'
    },
    {
        name: 'Education Loan',
        type: 'education',
        description: 'Invest in your future with our education loans. We support your academic aspirations for studies in India or abroad, covering tuition fees, accommodation, and other educational expenses.',
        shortDescription: 'Fund your education dreams domestically or abroad',
        minAmount: 100000,
        maxAmount: 7500000,
        interestRate: { min: 9, max: 14 },
        processingFee: 1,
        minTenure: 36,
        maxTenure: 180,
        eligibility: {
            minAge: 18,
            maxAge: 35,
            minIncome: 0,
            employmentType: ['salaried', 'self-employed', 'business', 'professional'],
            minCreditScore: 600
        },
        features: [
            'Cover 100% of education expenses',
            'Moratorium period during study',
            'No collateral up to ₹7.5 Lakhs',
            'Tax benefits under Section 80E',
            'Quick processing for top universities'
        ],
        requiredDocuments: [
            'Admission letter',
            'Fee structure',
            'Academic records',
            'Co-applicant KYC and income proof',
            'Collateral documents (if applicable)'
        ],
        icon: 'graduation-cap'
    },
    {
        name: 'Vehicle Loan',
        type: 'vehicle',
        description: 'Drive your dream vehicle home with our attractive auto loans. Whether it\'s a two-wheeler, car, or commercial vehicle, we offer quick approvals and competitive interest rates.',
        shortDescription: 'Easy financing for your dream vehicle',
        minAmount: 50000,
        maxAmount: 10000000,
        interestRate: { min: 9.5, max: 15 },
        processingFee: 1,
        minTenure: 12,
        maxTenure: 84,
        eligibility: {
            minAge: 21,
            maxAge: 60,
            minIncome: 20000,
            employmentType: ['salaried', 'self-employed', 'business', 'professional'],
            minCreditScore: 650
        },
        features: [
            'Up to 100% on-road funding',
            'Flexible tenure up to 7 years',
            'Quick approval within 24 hours',
            'Attractive interest rates',
            'Minimal documentation'
        ],
        requiredDocuments: [
            'Proforma invoice/Quotation',
            'KYC documents',
            'Income proof',
            'Bank statements (3 months)',
            'Driving license'
        ],
        icon: 'car'
    },
    {
        name: 'Gold Loan',
        type: 'gold',
        description: 'Unlock the value of your gold jewelry with our instant gold loans. Get quick cash without selling your precious ornaments, with transparent valuation and secure storage.',
        shortDescription: 'Instant cash against your gold valuables',
        minAmount: 10000,
        maxAmount: 5000000,
        interestRate: { min: 7.5, max: 16 },
        processingFee: 0.5,
        minTenure: 3,
        maxTenure: 36,
        eligibility: {
            minAge: 18,
            maxAge: 70,
            minIncome: 0,
            employmentType: ['salaried', 'self-employed', 'business', 'professional'],
            minCreditScore: 0
        },
        features: [
            'Lowest interest rates from 7.5%',
            'Instant disbursal within 30 minutes',
            'No income proof required',
            'Secure gold storage with insurance',
            'Flexible repayment options'
        ],
        requiredDocuments: [
            'KYC documents (Aadhaar/PAN)',
            'Gold ornaments for pledging',
            'Address proof'
        ],
        icon: 'coins'
    }
];

// Admin user
const adminUser = {
    firstName: 'Admin',
    lastName: 'User',
    email: 'admin@rdfinent.com',
    phone: '9999999999',
    password: 'Admin@123',
    role: 'admin',
    isVerified: true,
    kycStatus: 'verified'
};

// Seed function
const seedData = async () => {
    try {
        // Clear existing data
        await User.deleteMany({ role: 'admin' });
        await LoanProduct.deleteMany({});

        console.log('Cleared existing data...');

        // Create admin user
        const admin = await User.create(adminUser);
        console.log('Admin user created:', admin.email);

        // Create loan products
        const products = await LoanProduct.insertMany(loanProducts);
        console.log(`${products.length} loan products created`);

        console.log('\n✅ Seed data inserted successfully!');
        console.log('\n📧 Admin Login:');
        console.log('   Email: admin@rdfinent.com');
        console.log('   Password: Admin@123');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedData();
