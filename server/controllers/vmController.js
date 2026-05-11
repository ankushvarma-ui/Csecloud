const VM = require('../models/VM');

// GET /api/vms
exports.getVMs = async (req, res) => {
  try {
    const vms = await VM.find({ user: req.user._id }).sort('-createdAt');
    res.json({ vms });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// POST /api/vms
exports.createVM = async (req, res) => {
  try {
    const { name, cpu, ram, os, region, storage } = req.body;
    if (!name || !cpu || !ram || !os) return res.status(400).json({ message: 'Missing required fields' });
    const vm = await VM.create({ user: req.user._id, name, cpu, ram, os, region, storage: storage || '50 GB', status: 'running', cpuPct: Math.floor(Math.random() * 30), memPct: Math.floor(Math.random() * 40) });
    res.status(201).json({ vm });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// PUT /api/vms/:id/status
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const vm = await VM.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { status },
      { new: true }
    );
    if (!vm) return res.status(404).json({ message: 'VM not found' });
    res.json({ vm });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// DELETE /api/vms/:id
exports.deleteVM = async (req, res) => {
  try {
    const vm = await VM.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!vm) return res.status(404).json({ message: 'VM not found' });
    res.json({ message: 'VM deleted successfully' });
  } catch (err) { res.status(500).json({ message: err.message }); }
};
