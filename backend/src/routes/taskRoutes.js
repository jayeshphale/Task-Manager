const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const authMiddleware = require('../middleware/authMiddleware');
const { createTaskValidation, updateTaskValidation } = require('../middleware/validateRequest');

router.use(authMiddleware);

router.post('/', createTaskValidation, taskController.createTask);
router.get('/', taskController.getTasks);
router.patch('/:id', updateTaskValidation, taskController.updateTask);
router.delete('/:id', taskController.deleteTask);

module.exports = router;
