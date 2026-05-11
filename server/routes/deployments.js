const express = require('express');
const router = express.Router();
const Deployment = require('../models/Deployment');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/', async (req, res) => {
  try {
    const deployments = await Deployment.find({ user: req.user._id }).sort('-createdAt');
    res.json({ deployments });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/', async (req, res) => {
  try {
    const { name, runtime, region, instances, repoUrl, envVars } = req.body;
    if (!name || !runtime) return res.status(400).json({ message: 'Name and runtime are required' });
    const dep = await Deployment.create({
      user: req.user._id, name, runtime, region: region || 'Asia South (Hyderabad)',
      instances: instances || 1, repoUrl: repoUrl || '', envVars: envVars || '',
      status: 'pending', url: `https://${name}.csc.cloud`,
    });
    // Simulate deploy completing after 3s
    setTimeout(async () => {
      await Deployment.findByIdAndUpdate(dep._id, { status: 'running', updatedAt: new Date() });
    }, 3000);
    res.status(201).json({ deployment: dep });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/:id/status', async (req, res) => {
  try {
    const dep = await Deployment.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { status: req.body.status, updatedAt: new Date() },
      { new: true }
    );
    if (!dep) return res.status(404).json({ message: 'Deployment not found' });
    res.json({ deployment: dep });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    const dep = await Deployment.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!dep) return res.status(404).json({ message: 'Deployment not found' });
    res.json({ message: 'Deployment deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
