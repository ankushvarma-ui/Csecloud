const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

const BACKUPS = [
  { id: 1, res: 'vm-web-01', type: 'Full VM',      sched: 'Daily 2:00 AM',  last: 'Today 2:04 AM',     ok: true  },
  { id: 2, res: 'vol-db',    type: 'Incremental',  sched: 'Every 6 hours',  last: '6 hours ago',        ok: true  },
  { id: 3, res: 'obj-media', type: 'Object Sync',  sched: 'Hourly',         last: '52 min ago',         ok: true  },
  { id: 4, res: 'vm-api-01', type: 'Full VM',      sched: 'Daily 3:00 AM',  last: 'Yesterday 3:08 AM',  ok: false },
];

router.use(protect);

router.get('/', (req, res) => {
  res.json({
    backups: BACKUPS,
    stats: { total: 47, storageUsed: '1.8 TB', lastBackup: '4 hours ago', rto: '<15 min' },
  });
});

router.post('/run', (req, res) => {
  res.json({ message: 'Manual backup started. Estimated completion: 3 minutes.' });
});

router.post('/:id/restore', (req, res) => {
  const b = BACKUPS.find(b => b.id === parseInt(req.params.id));
  if (!b) return res.status(404).json({ message: 'Backup not found' });
  res.json({ message: `Restore initiated for ${b.res}. Estimated time: 5-10 minutes.` });
});

module.exports = router;
