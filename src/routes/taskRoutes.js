const express = require('express');
const taskController = require('../controllers/taskController');
const { validateCreateTask, validateUpdateTask } = require('../middlewares/validateTask');

const router = express.Router();

// NOT: Özel rotalar (/search, /assignee/:name) "/:id" rotasından ÖNCE tanımlanmalıdır.

// İsteğe bağlı: Görev arama  -> GET /api/tasks/search?keyword=backend
router.get('/search', taskController.searchTasks);

// İsteğe bağlı: Kullanıcı bazlı listeleme -> GET /api/tasks/assignee/musa
router.get('/assignee/:name', taskController.getTasksByAssignee);

// CRUD
router.get('/', taskController.getAllTasks);                              // Listeleme (+ filtre, sayfalama, sıralama)
router.get('/:id', taskController.getTaskById);                           // Detay
router.post('/', validateCreateTask, taskController.createTask);          // Ekleme
router.put('/:id', validateUpdateTask, taskController.updateTask);        // Güncelleme (tam)
router.patch('/:id', validateUpdateTask, taskController.updateTask);      // Güncelleme (kısmi)
router.delete('/:id', taskController.deleteTask);                         // Silme

module.exports = router;
