const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Invoice = require('../models/Invoice');

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE || '7d' });

// POST /api/auth/register
exports.register = async (req, res) => {
  try {
    const { name, email, password, company, plan } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: 'Name, email and password are required' });

    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ message: 'Email already registered' });

    const user = await User.create({ name, email, password, company: company || '', plan: plan || 'starter' });

    // Seed welcome invoice
    await Invoice.create({
      user: user._id,
      invoiceId: `CSC-${Date.now()}`,
      plan: plan || 'starter',
      amount: plan === 'professional' ? 2499 : plan === 'enterprise' ? 9999 : 0,
      status: 'paid',
      method: 'card',
      period: new Date().toLocaleString('default', { month: 'long', year: 'numeric' }),
    });

    res.status(201).json({
      token: signToken(user._id),
      user: { id: user._id, name: user.name, email: user.email, plan: user.plan, company: user.company },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: 'Email and password are required' });

    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.matchPassword(password)))
      return res.status(401).json({ message: 'Invalid email or password' });

    res.json({
      token: signToken(user._id),
      user: { id: user._id, name: user.name, email: user.email, plan: user.plan, company: user.company },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/auth/me
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    res.json({ user: { id: user._id, name: user.name, email: user.email, plan: user.plan, company: user.company, phone: user.phone, notifications: user.notifications, twoFactor: user.twoFactor } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/auth/profile
exports.updateProfile = async (req, res) => {
  try {
    const { name, email, company, phone, notifications, twoFactor } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, email, company, phone, notifications, twoFactor },
      { new: true, runValidators: true }
    );
    res.json({ user: { id: user._id, name: user.name, email: user.email, plan: user.plan, company: user.company, phone: user.phone, notifications: user.notifications, twoFactor: user.twoFactor } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/auth/password
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id).select('+password');
    if (!(await user.matchPassword(currentPassword)))
      return res.status(400).json({ message: 'Current password is incorrect' });
    user.password = newPassword;
    await user.save();
    res.json({ message: 'Password updated successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
