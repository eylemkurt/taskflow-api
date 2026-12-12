const express = require('express');
const reportController = require('../controllers/reportController');

const router = express.Router();

router.get('/completed', reportController.getCompletedReport); // Tamamlanan görev sayısı
router.get('/pending', reportController.getPendingReport);     // Bekleyen görev sayısı
router.get('/summary', reportController.getSummary);           // Genel sistem özeti

module.exports = router;
