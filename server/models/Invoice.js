const mongoose = require('mongoose');

const invoiceSchema = new mongoose.Schema({
  user:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  invoiceId: { type: String, required: true, unique: true },
  plan:    { type: String, required: true },
  amount:  { type: Number, required: true },
  currency: { type: String, default: 'INR' },
  status:  { type: String, enum: ['paid', 'pending', 'overdue'], default: 'pending' },
  method:  { type: String, default: 'card' },
  period:  { type: String },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Invoice', invoiceSchema);
