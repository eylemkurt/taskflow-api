const fs = require('fs');
const path = require('path');
const { LOG_FILE } = require('../config');

// Log klasörü yoksa oluştur
fs.mkdirSync(path.dirname(LOG_FILE), { recursive: true });

/**
 * Logger Middleware
 * Her isteğin method, endpoint ve zaman damgasını konsola ve logs/requests.log dosyasına yazar.
 * Yanıt tamamlandığında durum kodu ve süre de eklenir.
 */
function logger(req, res, next) {
  const start = Date.now();
  const timestamp = new Date().toISOString();

  res.on('finish', () => {
    const duration = Date.now() - start;
    const line = `[${timestamp}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${duration} ms)`;

    if (process.env.NODE_ENV !== 'test') console.log(line);

    fs.appendFile(LOG_FILE, line + '\n', (err) => {
      if (err) console.error('Log dosyasına yazılamadı:', err.message);
    });
  });

  next();
}

module.exports = logger;
