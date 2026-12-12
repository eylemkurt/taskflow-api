/**
 * Otomatik API testleri (Node.js yerleşik test modülü ile, ek kütüphane gerekmez)
 * Çalıştırma: npm test
 * Testler geçici bir veri dosyası kullanır; src/data/tasks.json etkilenmez.
 */
const { test, before, after } = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'taskflow-'));
process.env.NODE_ENV = 'test';
process.env.DATA_FILE = path.join(tmpDir, 'tasks.json');
process.env.LOG_FILE = path.join(tmpDir, 'requests.log');
fs.copyFileSync(path.join(__dirname, '..', 'src', 'data', 'seed.json'), process.env.DATA_FILE);

const app = require('../src/app');
let server;
let base;
let createdId;

before(() => new Promise((resolve) => {
  server = app.listen(0, () => {
    base = `http://localhost:${server.address().port}/api`;
    resolve();
  });
}));
after(() => { server.close(); fs.rmSync(tmpDir, { recursive: true, force: true }); });

const req = async (method, url, body) => {
  const res = await fetch(base + url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  return { status: res.status, body: await res.json() };
};

test('POST /tasks - görev ekleme', async () => {
  const r = await req('POST', '/tasks', { title: 'Yeni backend görevi', description: 'Test', priority: 'high', assignee: 'musa' });
  assert.strictEqual(r.status, 201);
  assert.strictEqual(r.body.data.status, 'pending');
  createdId = r.body.data.id;
});

test('GET /tasks - görev listeleme', async () => {
  const r = await req('GET', '/tasks');
  assert.strictEqual(r.status, 200);
  assert.strictEqual(r.body.count, 9);
});

test('GET /tasks/:id - görev detayı', async () => {
  const r = await req('GET', `/tasks/${createdId}`);
  assert.strictEqual(r.status, 200);
  assert.strictEqual(r.body.data.title, 'Yeni backend görevi');
});

test('PUT /tasks/:id - görev güncelleme', async () => {
  const r = await req('PUT', `/tasks/${createdId}`, { status: 'completed' });
  assert.strictEqual(r.status, 200);
  assert.strictEqual(r.body.data.status, 'completed');
});

test('DELETE /tasks/:id - görev silme', async () => {
  const r = await req('DELETE', `/tasks/${createdId}`);
  assert.strictEqual(r.status, 200);
  const again = await req('GET', `/tasks/${createdId}`);
  assert.strictEqual(again.status, 404);
});

test('Validation - eksik/geçersiz alanlarda 400', async () => {
  const r = await req('POST', '/tasks', { title: 'a', priority: 'urgent' });
  assert.strictEqual(r.status, 400);
  assert.ok(r.body.errors.length >= 3);
});

test('Filtreleme, arama, sayfalama, sıralama', async () => {
  assert.strictEqual((await req('GET', '/tasks?status=completed')).body.count, 2);
  assert.strictEqual((await req('GET', '/tasks?priority=high')).body.count, 3);
  assert.ok((await req('GET', '/tasks/search?keyword=backend')).body.count >= 1);
  assert.strictEqual((await req('GET', '/tasks/assignee/musa')).body.count, 2);
  const p = await req('GET', '/tasks?page=2&limit=3');
  assert.strictEqual(p.body.count, 3);
  assert.strictEqual(p.body.totalPages, 3);
  const s = await req('GET', '/tasks?sort=-priority');
  assert.strictEqual(s.body.data[0].priority, 'high');
});

test('Raporlar', async () => {
  assert.strictEqual((await req('GET', '/reports/completed')).body.data.completedCount, 2);
  assert.strictEqual((await req('GET', '/reports/pending')).body.data.pendingCount, 4);
  const s = await req('GET', '/reports/summary');
  assert.strictEqual(s.body.data.totalTasks, 8);
});

test('Logger - istekler log dosyasına yazılıyor', async () => {
  await new Promise((r) => setTimeout(r, 100));
  const log = fs.readFileSync(process.env.LOG_FILE, 'utf-8');
  assert.match(log, /\] GET \/api\/tasks -> 200/);
});

test('Bilinmeyen endpoint - 404', async () => {
  const r = await req('GET', '/olmayan');
  assert.strictEqual(r.status, 404);
});
