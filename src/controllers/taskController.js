const taskService = require('../services/taskService');
const AppError = require('../utils/AppError');
const { STATUSES, PRIORITIES } = require('../config');

const PRIORITY_ORDER = { low: 1, medium: 2, high: 3 };
const SORTABLE = ['createdAt', 'updatedAt', 'dueDate', 'title', 'priority', 'status'];

/**
 * GET /api/tasks
 * Tüm görevleri listeler.
 * İsteğe bağlı sorgu parametreleri:
 *   status=pending|in-progress|completed
 *   priority=low|medium|high
 *   assignee=musa
 *   sort=createdAt  (azalan için: sort=-createdAt)
 *   page=1&limit=10
 */
function getAllTasks(req, res, next) {
  try {
    const { status, priority, assignee, sort, page, limit } = req.query;
    let tasks = taskService.findAll();

    // Filtreleme
    if (status) {
      if (!STATUSES.includes(status)) throw new AppError(`Geçersiz status. Geçerli değerler: ${STATUSES.join(', ')}`, 400);
      tasks = tasks.filter((t) => t.status === status);
    }
    if (priority) {
      if (!PRIORITIES.includes(priority)) throw new AppError(`Geçersiz priority. Geçerli değerler: ${PRIORITIES.join(', ')}`, 400);
      tasks = tasks.filter((t) => t.priority === priority);
    }
    if (assignee) {
      tasks = tasks.filter((t) => t.assignee.toLowerCase() === assignee.toLowerCase());
    }

    // Sıralama
    if (sort) {
      const desc = sort.startsWith('-');
      const field = desc ? sort.slice(1) : sort;
      if (!SORTABLE.includes(field)) throw new AppError(`Geçersiz sort alanı. Geçerli alanlar: ${SORTABLE.join(', ')}`, 400);
      tasks = [...tasks].sort((a, b) => {
        let x = a[field];
        let y = b[field];
        if (field === 'priority') { x = PRIORITY_ORDER[x]; y = PRIORITY_ORDER[y]; }
        if (x == null) return 1;
        if (y == null) return -1;
        const result = x > y ? 1 : x < y ? -1 : 0;
        return desc ? -result : result;
      });
    }

    const total = tasks.length;

    // Sayfalama
    if (page || limit) {
      const p = parseInt(page, 10) || 1;
      const l = parseInt(limit, 10) || 10;
      if (p < 1 || l < 1) throw new AppError('page ve limit pozitif sayı olmalıdır', 400);
      const start = (p - 1) * l;
      return res.json({
        success: true,
        count: tasks.slice(start, start + l).length,
        total,
        page: p,
        limit: l,
        totalPages: Math.ceil(total / l),
        data: tasks.slice(start, start + l),
      });
    }

    res.json({ success: true, count: total, data: tasks });
  } catch (err) {
    next(err);
  }
}

/** GET /api/tasks/:id - Görev detayı */
function getTaskById(req, res, next) {
  const task = taskService.findById(req.params.id);
  if (!task) return next(new AppError(`Görev bulunamadı (id: ${req.params.id})`, 404));
  res.json({ success: true, data: task });
}

/** POST /api/tasks - Yeni görev oluşturur */
function createTask(req, res, next) {
  try {
    const task = taskService.create(req.body);
    res.status(201).json({ success: true, message: 'Görev başarıyla oluşturuldu', data: task });
  } catch (err) {
    next(err);
  }
}

/** PUT/PATCH /api/tasks/:id - Görevi günceller */
function updateTask(req, res, next) {
  try {
    const task = taskService.update(req.params.id, req.body);
    if (!task) throw new AppError(`Görev bulunamadı (id: ${req.params.id})`, 404);
    res.json({ success: true, message: 'Görev başarıyla güncellendi', data: task });
  } catch (err) {
    next(err);
  }
}

/** DELETE /api/tasks/:id - Görevi siler */
function deleteTask(req, res, next) {
  try {
    const task = taskService.remove(req.params.id);
    if (!task) throw new AppError(`Görev bulunamadı (id: ${req.params.id})`, 404);
    res.json({ success: true, message: 'Görev başarıyla silindi', data: task });
  } catch (err) {
    next(err);
  }
}

/** GET /api/tasks/search?keyword=backend - Başlık ve açıklamada arama */
function searchTasks(req, res, next) {
  const keyword = (req.query.keyword || '').trim().toLowerCase();
  if (!keyword) return next(new AppError('keyword parametresi zorunludur', 400));

  const tasks = taskService
    .findAll()
    .filter((t) => t.title.toLowerCase().includes(keyword) || (t.description || '').toLowerCase().includes(keyword));

  res.json({ success: true, keyword, count: tasks.length, data: tasks });
}

/** GET /api/tasks/assignee/:name - Belirli kişiye atanmış görevler */
function getTasksByAssignee(req, res) {
  const name = req.params.name.toLowerCase();
  const tasks = taskService.findAll().filter((t) => t.assignee.toLowerCase() === name);
  res.json({ success: true, assignee: req.params.name, count: tasks.length, data: tasks });
}

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  searchTasks,
  getTasksByAssignee,
};
