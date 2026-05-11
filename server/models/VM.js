const mongoose = require('mongoose');

const vmSchema = new mongoose.Schema({
  user:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name:    { type: String, required: true, trim: true },
  cpu:     { type: String, required: true },
  ram:     { type: String, required: true },
  storage: { type: String, default: '50 GB' },
  os:      { type: String, required: true },
  region:  { type: String, default: 'Asia South (Hyderabad)' },
  status:  { type: String, enum: ['running', 'stopped', 'pending', 'terminated'], default: 'pending' },
  ip:      { type: String, default: () => `10.0.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}` },
  cpuPct:  { type: Number, default: 0 },
  memPct:  { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('VM', vmSchema);
