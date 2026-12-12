const app = require('./app');
const config = require('./config');

app.listen(config.PORT, () => {
  console.log(`🚀 TaskFlow API çalışıyor: http://localhost:${config.PORT}`);
  console.log(`📄 Sağlık kontrolü:        http://localhost:${config.PORT}/api/health`);
});
