const express = require('express');
const router = express.Router();
const Invoice = require('../models/Invoice');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

router.use(protect);

// Get invoices
router.get('/invoices', async (req, res) => {
  try {
    const invoices = await Invoice.find({ user: req.user._id }).sort('-createdAt');
    res.json({ invoices });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Make payment / upgrade plan
router.post('/pay', async (req, res) => {
  try {
    const { plan, method, coupon } = req.body;
    const prices = { starter: 0, professional: 2499, enterprise: 9999 };
    let amount = prices[plan] || 0;

    // Apply coupon
    if (coupon && coupon.toUpperCase() === 'SAVE20') amount = Math.round(amount * 0.8);

    // Update user plan
    await User.findByIdAndUpdate(req.user._id, { plan });

    // Create invoice
    const invoice = await Invoice.create({
      user: req.user._id,
      invoiceId: `CSC-${Date.now()}`,
      plan,
      amount,
      status: amount === 0 ? 'paid' : 'paid',
      method: method || 'card',
      period: new Date().toLocaleString('default', { month: 'long', year: 'numeric' }),
    });

    res.json({ invoice, message: `Successfully subscribed to ${plan} plan` });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Validate coupon
router.post('/coupon', (req, res) => {
  const { code } = req.body;
  const valid = code?.toUpperCase() === 'SAVE20';
  res.json({ valid, discount: valid ? 20 : 0, message: valid ? '20% discount applied!' : 'Invalid coupon code' });
});

module.exports = router;
