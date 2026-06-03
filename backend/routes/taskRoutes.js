const express = require('express');
const {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  createDefaultTasks,
} = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').get(protect, getTasks).post(protect, createTask);
router.post('/defaults', protect, createDefaultTasks);
router.route('/:id').put(protect, updateTask).delete(protect, deleteTask);

module.exports = router;