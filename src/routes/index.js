const express = require('express');
const taskRoutes = require('./taskRoutes');
const reportRoutes = require('./reportRoutes');

const router = express.Router();

router.get('/health', (req, res) => {
  res.json({ success: true, status: 'OK', time: new Date().toISOString() });
});

router.use('/tasks', taskRoutes);
router.use('/reports', reportRoutes);

module.exports = router;
