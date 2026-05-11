const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/', (req, res) => {
  // Simulate real-time metrics with small random variance
  const base = { cpu: 61, mem: 42, net: 847, disk: 46, response: 142, uptime: 99.97 };
  const jitter = (v, max = 5) => Math.min(100, Math.max(0, v + (Math.random() * max * 2 - max)));
  res.json({
    cpu:       parseFloat(jitter(base.cpu).toFixed(1)),
    mem:       parseFloat(jitter(base.mem).toFixed(1)),
    network:   Math.round(jitter(base.net, 30)),
    disk:      parseFloat(jitter(base.disk).toFixed(1)),
    response:  Math.round(jitter(base.response, 15)),
    uptime:    base.uptime,
    timestamp: new Date(),
    alerts: [
      { level: 'warn',  title: 'High Disk I/O on vm-db-01',     desc: 'Write throughput exceeded 80% threshold' },
      { level: 'info',  title: 'Scheduled Maintenance Window',   desc: 'Saturday 2:00–4:00 AM IST' },
      { level: 'ok',    title: 'Backup Completed Successfully',  desc: 'All volumes backed up 4 hours ago' },
    ],
  });
});

module.exports = router;
