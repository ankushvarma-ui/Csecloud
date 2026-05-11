const express = require('express');
const router = express.Router();
const Ticket = require('../models/Ticket');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/', async (req, res) => {
  try {
    const tickets = await Ticket.find({ user: req.user._id }).sort('-createdAt');
    res.json({ tickets });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/', async (req, res) => {
  try {
    const { subject, category, priority, description } = req.body;
    if (!subject || !category) return res.status(400).json({ message: 'Subject and category are required' });
    const ticket = await Ticket.create({ user: req.user._id, subject, category, priority: priority || 'med', description: description || '' });
    res.status(201).json({ ticket });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/:id/status', async (req, res) => {
  try {
    const ticket = await Ticket.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { status: req.body.status, updatedAt: new Date() },
      { new: true }
    );
    if (!ticket) return res.status(404).json({ message: 'Ticket not found' });
    res.json({ ticket });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    await Ticket.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    res.json({ message: 'Ticket deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
