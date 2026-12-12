// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  // Hatalı JSON gövdesi
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ success: false, message: 'Geçersiz JSON formatı' });
  }

  const status = err.statusCode || 500;
  if (status === 500) console.error(err);

  res.status(status).json({
    success: false,
    message: err.message || 'Sunucu hatası',
  });
}

module.exports = errorHandler;
