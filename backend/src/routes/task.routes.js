const express = require('express');
const router = express.Router();
const taskController = require('../controllers/task.controller');
const { protect } = require('../middleware/auth.middleware');
const {
  createTaskValidation,
  updateTaskValidation,
  taskIdValidation,
  taskQueryValidation
} = require('../middleware/validation.middleware');

// All routes are protected
router.use(protect);

router.route('/')
  .get(taskQueryValidation, taskController.getTasks)
  .post(createTaskValidation, taskController.createTask);

router.get('/stats', taskController.getTaskStats);

router.route('/:id')
  .get(taskIdValidation, taskController.getTask)
  .put([taskIdValidation, updateTaskValidation], taskController.updateTask)
  .delete(taskIdValidation, taskController.deleteTask);

module.exports = router;
