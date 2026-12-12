const express = require('express');
const logger = require('./middlewares/logger');
const notFound = require('./middlewares/notFound');
const errorHandler = require('./middlewares/errorHandler');
const routes = require('./routes');

const app = express();

// Temel Middleware: tüm istekleri loglar (method, endpoint, zaman damgası)
// En başta tanımlanır, böylece hatalı istekler dahil her istek kayda geçer.
app.use(logger);

// Gelen JSON gövdesini (body) okuyabilmek için
app.use(express.json());

// Ana sayfa: API hakkında kısa bilgi
app.get('/', (req, res) => {
  res.json({
    name: 'TaskFlow API',
    description: 'Görev ve Proje Yönetim Sistemi REST API',
    version: '1.0.0',
    docs: 'README.md ve docs/API.md dosyalarına bakınız',
    endpoints: {
      health: 'GET /api/health',
      tasks: '/api/tasks',
      reports: '/api/reports',
    },
  });
});

// Tüm API rotaları /api altında
app.use('/api', routes);

// 404 ve hata yönetimi
app.use(notFound);
app.use(errorHandler);

module.exports = app;
