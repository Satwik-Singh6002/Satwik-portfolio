const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/error');

// Load environment variables
dotenv.config();

// Connect to database
connectDB();

// Initialize Express app
const app = express();

// Security middleware
app.use(helmet());

// Rate limiting
const limiter = rateLimit({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
    message: {
        success: false,
        message: 'Too many requests, please try again later'
    }
});
app.use('/api', limiter);

// CORS configuration
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true
}));

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Import routes
const authRoutes = require('./routes/auth');
const loanRoutes = require('./routes/loans');
const adminRoutes = require('./routes/admin');

// Mount routes
app.use('/api/auth', authRoutes);
app.use('/api/loans', loanRoutes);
app.use('/api/admin', adminRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'R.D. Fin Enterprises API is running',
        timestamp: new Date().toISOString()
    });
});

// API documentation endpoint
app.get('/api', (req, res) => {
    res.json({
        success: true,
        message: 'Welcome to R.D. Fin Enterprises API',
        version: '1.0.0',
        endpoints: {
            auth: {
                'POST /api/auth/register': 'Register new user',
                'POST /api/auth/login': 'Login user',
                'GET /api/auth/me': 'Get current user (protected)'
            },
            loans: {
                'GET /api/loans/products': 'Get all loan products',
                'POST /api/loans/calculate-emi': 'Calculate EMI',
                'POST /api/loans/check-eligibility': 'Check loan eligibility',
                'POST /api/loans/apply': 'Submit loan application (protected)',
                'GET /api/loans/my-applications': 'Get user applications (protected)'
            },
            admin: {
                'GET /api/admin/dashboard': 'Get dashboard stats (admin)',
                'GET /api/admin/users': 'Get all users (admin)',
                'GET /api/admin/applications': 'Get all applications (admin)'
            }
        }
    });
});

// Error handler middleware
app.use(errorHandler);

// Handle 404
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║     R.D. Fin Enterprises - Loan Management System          ║
║     Founded by: Gyanendra Narayan Singh                    ║
║                                                            ║
║     Server running on port ${PORT}                            ║
║     Environment: ${process.env.NODE_ENV || 'development'}                         ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
  `);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
    console.error(`Unhandled Rejection: ${err.message}`);
    // Close server & exit on unhandled rejection
    // server.close(() => process.exit(1));
});

module.exports = app;
