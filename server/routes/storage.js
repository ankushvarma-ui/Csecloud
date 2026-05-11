const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

router.use(protect);

const VOLUMES = [
  { id: 1, name: 'vol-primary', type: 'Block SSD', size: '500 GB', used: '310 GB', pct: 62, attachedTo: 'vm-web-01', status: 'attached' },
  { id: 2, name: 'vol-db',      type: 'Block SSD', size: '1 TB',   used: '780 GB', pct: 76, attachedTo: 'vm-db-01',  status: 'attached' },
  { id: 3, name: 'obj-media',   type: 'Object',    size: '5 TB',   used: '1.2 TB', pct: 24, attachedTo: '—',         status: 'active'   },
  { id: 4, name: 'vol-backup',  type: 'HDD',       size: '2 TB',   used: '340 GB', pct: 17, attachedTo: 'Backup',    status: 'attached' },
];

router.get('/', (req, res) => {
  res.json({ volumes: VOLUMES, stats: { total: '10 TB', used: '2.4 TB', snapshots: 17 } });
});

router.post('/', (req, res) => {
  res.json({ message: 'Volume provisioning started. Ready in ~2 minutes.' });
});

module.exports = router;
