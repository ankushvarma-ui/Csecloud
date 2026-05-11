const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name:      { type: String, required: true, trim: true },
  email:     { type: String, required: true, unique: true, lowercase: true, trim: true },
  password:  { type: String, required: true, minlength: 6, select: false },
  company:   { type: String, default: '' },
  phone:     { type: String, default: '' },
  plan:      { type: String, enum: ['starter', 'professional', 'enterprise'], default: 'starter' },
  avatar:    { type: String, default: '' },
  twoFactor: { type: Boolean, default: false },
  notifications: {
    billing:  { type: Boolean, default: true },
    sms:      { type: Boolean, default: true },
    backup:   { type: Boolean, default: true },
    digest:   { type: Boolean, default: false },
  },
  createdAt: { type: Date, default: Date.now },
});

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.matchPassword = async function (entered) {
  return bcrypt.compare(entered, this.password);
};

module.exports = mongoose.model('User', userSchema);
