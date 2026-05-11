const mongoose = require('mongoose');

const deploymentSchema = new mongoose.Schema({
  user:      { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name:      { type: String, required: true, trim: true },
  runtime:   { type: String, required: true },
  region:    { type: String, default: 'Asia South (Hyderabad)' },
  instances: { type: Number, default: 1, min: 1, max: 20 },
  repoUrl:   { type: String, default: '' },
  envVars:   { type: String, default: '' },
  status:    { type: String, enum: ['running', 'stopped', 'pending', 'failed'], default: 'pending' },
  url:       { type: String, default: '' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Deployment', deploymentSchema);
