const taskService = require('../services/taskService');
const { STATUSES, PRIORITIES } = require('../config');

const countBy = (tasks, field, keys) =>
  keys.reduce((acc, key) => ({ ...acc, [key]: tasks.filter((t) => t[field] === key).length }), {});

/** GET /api/reports/completed - Tamamlanan görev sayısı */
function getCompletedReport(req, res) {
  const tasks = taskService.findAll().filter((t) => t.status === 'completed');
  res.json({ success: true, data: { completedCount: tasks.length, tasks } });
}

/** GET /api/reports/pending - Bekleyen (tamamlanmamış) görev sayısı */
function getPendingReport(req, res) {
  const all = taskService.findAll();
  const pending = all.filter((t) => t.status === 'pending');
  const inProgress = all.filter((t) => t.status === 'in-progress');
  res.json({
    success: true,
    data: {
      pendingCount: pending.length,
      inProgressCount: inProgress.length,
      notCompletedTotal: pending.length + inProgress.length,
      tasks: [...pending, ...inProgress],
    },
  });
}

/** GET /api/reports/summary - Genel sistem özeti */
function getSummary(req, res) {
  const tasks = taskService.findAll();
  const today = new Date().toISOString().slice(0, 10);

  const byAssignee = {};
  tasks.forEach((t) => {
    byAssignee[t.assignee] = byAssignee[t.assignee] || { total: 0, completed: 0 };
    byAssignee[t.assignee].total += 1;
    if (t.status === 'completed') byAssignee[t.assignee].completed += 1;
  });

  const completed = tasks.filter((t) => t.status === 'completed').length;

  res.json({
    success: true,
    data: {
      totalTasks: tasks.length,
      byStatus: countBy(tasks, 'status', STATUSES),
      byPriority: countBy(tasks, 'priority', PRIORITIES),
      byAssignee,
      overdueTasks: tasks.filter((t) => t.dueDate && t.dueDate < today && t.status !== 'completed').length,
      completionRate: tasks.length ? `${Math.round((completed / tasks.length) * 100)}%` : '0%',
      generatedAt: new Date().toISOString(),
    },
  });
}

module.exports = { getCompletedReport, getPendingReport, getSummary };
