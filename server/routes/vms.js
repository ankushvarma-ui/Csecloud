const express = require('express');
const router = express.Router();
const { getVMs, createVM, updateStatus, deleteVM } = require('../controllers/vmController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/',             getVMs);
router.post('/',            createVM);
router.put('/:id/status',   updateStatus);
router.delete('/:id',       deleteVM);

module.exports = router;
