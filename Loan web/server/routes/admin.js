const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const LoanApplication = require('../models/LoanApplication');
const LoanProduct = require('../models/LoanProduct');
const Transaction = require('../models/Transaction');
const { protect, authorize } = require('../middleware/auth');

// Apply admin protection to all routes
router.use(protect);
router.use(authorize('admin'));

// @route   GET /api/admin/dashboard
// @desc    Get dashboard statistics
// @access  Admin
router.get('/dashboard', async (req, res) => {
    try {
        const [
            totalUsers,
            totalApplications,
            pendingApplications,
            approvedApplications,
            rejectedApplications,
            totalDisbursed,
            recentApplications
        ] = await Promise.all([
            User.countDocuments({ role: 'customer' }),
            LoanApplication.countDocuments(),
            LoanApplication.countDocuments({ status: { $in: ['submitted', 'under_review', 'documents_required'] } }),
            LoanApplication.countDocuments({ status: 'approved' }),
            LoanApplication.countDocuments({ status: 'rejected' }),
            LoanApplication.aggregate([
                { $match: { status: 'disbursed' } },
                { $group: { _id: null, total: { $sum: '$amount' } } }
            ]),
            LoanApplication.find()
                .populate('user', 'firstName lastName email')
                .sort('-createdAt')
                .limit(10)
        ]);

        // Get monthly application stats
        const monthlyStats = await LoanApplication.aggregate([
            {
                $group: {
                    _id: {
                        year: { $year: '$createdAt' },
                        month: { $month: '$createdAt' }
                    },
                    count: { $sum: 1 },
                    amount: { $sum: '$amount' }
                }
            },
            { $sort: { '_id.year': -1, '_id.month': -1 } },
            { $limit: 6 }
        ]);

        res.json({
            success: true,
            data: {
                stats: {
                    totalUsers,
                    totalApplications,
                    pendingApplications,
                    approvedApplications,
                    rejectedApplications,
                    totalDisbursed: totalDisbursed[0]?.total || 0
                },
                monthlyStats: monthlyStats.reverse(),
                recentApplications
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch dashboard stats',
            error: error.message
        });
    }
});

// @route   GET /api/admin/users
// @desc    Get all users
// @access  Admin
router.get('/users', async (req, res) => {
    try {
        const { page = 1, limit = 20, search = '', role = '' } = req.query;

        const query = {};
        if (search) {
            query.$or = [
                { firstName: new RegExp(search, 'i') },
                { lastName: new RegExp(search, 'i') },
                { email: new RegExp(search, 'i') },
                { phone: new RegExp(search, 'i') }
            ];
        }
        if (role) {
            query.role = role;
        }

        const users = await User.find(query)
            .sort('-createdAt')
            .skip((page - 1) * limit)
            .limit(parseInt(limit));

        const total = await User.countDocuments(query);

        res.json({
            success: true,
            data: users,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total,
                pages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch users',
            error: error.message
        });
    }
});

// @route   GET /api/admin/applications
// @desc    Get all loan applications
// @access  Admin
router.get('/applications', async (req, res) => {
    try {
        const { page = 1, limit = 20, status = '', loanType = '' } = req.query;

        const query = {};
        if (status) query.status = status;
        if (loanType) query.loanType = loanType;

        const applications = await LoanApplication.find(query)
            .populate('user', 'firstName lastName email phone')
            .populate('loanProduct', 'name')
            .sort('-createdAt')
            .skip((page - 1) * limit)
            .limit(parseInt(limit));

        const total = await LoanApplication.countDocuments(query);

        res.json({
            success: true,
            data: applications,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total,
                pages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch applications',
            error: error.message
        });
    }
});

// @route   GET /api/admin/applications/:id
// @desc    Get single application details
// @access  Admin
router.get('/applications/:id', async (req, res) => {
    try {
        const application = await LoanApplication.findById(req.params.id)
            .populate('user')
            .populate('loanProduct');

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

// @route   PATCH /api/admin/applications/:id/status
// @desc    Update application status
// @access  Admin
router.patch('/applications/:id/status', [
    body('status').isIn(['under_review', 'documents_required', 'approved', 'rejected', 'disbursed']),
    body('note').optional().isString()
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            errors: errors.array().map(err => err.msg)
        });
    }

    try {
        const { status, note, rejectionReason } = req.body;

        const application = await LoanApplication.findById(req.params.id);

        if (!application) {
            return res.status(404).json({
                success: false,
                message: 'Application not found'
            });
        }

        // Update status
        application.status = status;
        application.timeline.push({
            status,
            note: note || `Status updated to ${status}`,
            updatedBy: req.user.id,
            updatedAt: new Date()
        });

        // Handle specific status updates
        if (status === 'approved') {
            application.approvedAt = new Date();
        } else if (status === 'rejected') {
            application.rejectedAt = new Date();
            application.rejectionReason = rejectionReason;
        } else if (status === 'disbursed') {
            application.disbursedAt = new Date();
        }

        await application.save();

        res.json({
            success: true,
            message: `Application status updated to ${status}`,
            data: application
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update application status',
            error: error.message
        });
    }
});

// @route   POST /api/admin/applications/:id/note
// @desc    Add admin note to application
// @access  Admin
router.post('/applications/:id/note', [
    body('note').notEmpty().withMessage('Note is required')
], async (req, res) => {
    try {
        const application = await LoanApplication.findById(req.params.id);

        if (!application) {
            return res.status(404).json({
                success: false,
                message: 'Application not found'
            });
        }

        application.adminNotes.push({
            note: req.body.note,
            addedBy: req.user.id,
            addedAt: new Date()
        });

        await application.save();

        res.json({
            success: true,
            message: 'Note added successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to add note',
            error: error.message
        });
    }
});

// @route   POST /api/admin/loan-products
// @desc    Create new loan product
// @access  Admin
router.post('/loan-products', async (req, res) => {
    try {
        const product = await LoanProduct.create(req.body);

        res.status(201).json({
            success: true,
            message: 'Loan product created successfully',
            data: product
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to create loan product',
            error: error.message
        });
    }
});

// @route   PUT /api/admin/loan-products/:id
// @desc    Update loan product
// @access  Admin
router.put('/loan-products/:id', async (req, res) => {
    try {
        const product = await LoanProduct.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Loan product not found'
            });
        }

        res.json({
            success: true,
            message: 'Loan product updated successfully',
            data: product
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update loan product',
            error: error.message
        });
    }
});

module.exports = router;
