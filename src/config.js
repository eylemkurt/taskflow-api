const path = require('path');

module.exports = {
  PORT: process.env.PORT || 3000,
  // Görev verilerinin saklandığı JSON dosyası
  DATA_FILE: process.env.DATA_FILE || path.join(__dirname, 'data', 'tasks.json'),
  // Logger middleware'inin yazdığı log dosyası
  LOG_FILE: process.env.LOG_FILE || path.join(__dirname, '..', 'logs', 'requests.log'),
  // Geçerli değerler
  STATUSES: ['pending', 'in-progress', 'completed'],
  PRIORITIES: ['low', 'medium', 'high'],
};
