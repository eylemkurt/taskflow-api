/**
 * Örnek verileri yükler:  npm run seed
 * src/data/tasks.json dosyasını src/data/seed.json içeriğiyle sıfırlar.
 */
const fs = require('fs');
const path = require('path');
const { DATA_FILE } = require('../config');

const seed = fs.readFileSync(path.join(__dirname, '..', 'data', 'seed.json'), 'utf-8');
fs.writeFileSync(DATA_FILE, seed);
console.log(`✅ ${JSON.parse(seed).length} örnek görev yüklendi -> ${DATA_FILE}`);
