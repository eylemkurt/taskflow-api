const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { DATA_FILE } = require('../config');

/**
 * Veri katmanı: Görevleri JSON dosyasında saklar.
 * Gerçek bir projede burası bir veritabanı (MongoDB, PostgreSQL vb.) ile değiştirilebilir.
 */

function readTasks() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
    fs.writeFileSync(DATA_FILE, '[]');
  }
  const raw = fs.readFileSync(DATA_FILE, 'utf-8');
  return raw.trim() ? JSON.parse(raw) : [];
}

function writeTasks(tasks) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2));
}

function findAll() {
  return readTasks();
}

function findById(id) {
  return readTasks().find((t) => t.id === id);
}

function create(data) {
  const tasks = readTasks();
  const now = new Date().toISOString();
  const task = {
    id: crypto.randomUUID(),
    title: data.title.trim(),
    description: data.description || '',
    status: data.status || 'pending',
    priority: data.priority || 'medium',
    assignee: data.assignee.trim(),
    project: data.project || null,
    dueDate: data.dueDate || null,
    createdAt: now,
    updatedAt: now,
  };
  tasks.push(task);
  writeTasks(tasks);
  return task;
}

function update(id, data) {
  const tasks = readTasks();
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return null;

  // id ve createdAt değiştirilemez
  const { id: _id, createdAt: _c, ...changes } = data;
  tasks[index] = { ...tasks[index], ...changes, updatedAt: new Date().toISOString() };
  writeTasks(tasks);
  return tasks[index];
}

function remove(id) {
  const tasks = readTasks();
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return null;
  const [deleted] = tasks.splice(index, 1);
  writeTasks(tasks);
  return deleted;
}

module.exports = { findAll, findById, create, update, remove };
