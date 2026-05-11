const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
  user:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  subject:  { type: String, required: true, trim: true },
  category: { type: String, required: true },
  priority: { type: String, enum: ['low', 'med', 'high'], default: 'med' },
  description: { type: String, default: '' },
  status:   { type: String, enum: ['open', 'in-progress', 'resolved', 'closed'], default: 'open' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Ticket', ticketSchema);
