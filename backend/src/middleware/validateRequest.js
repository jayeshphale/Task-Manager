const { body } = require('express-validator');

const ALLOWED_STATUS = ['todo', 'in-progress', 'done'];

const registerValidation = [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
];

const loginValidation = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
];

const createTaskValidation = [
  body('title').notEmpty().withMessage('Title is required'),
  body('status').optional().isIn(ALLOWED_STATUS).withMessage('Invalid status'),
  body('dueDate').optional().isISO8601().toDate().withMessage('Invalid date'),
];

const updateTaskValidation = [
  body('title').optional().notEmpty().withMessage('Title is required'),
  body('status').optional().isIn(ALLOWED_STATUS).withMessage('Invalid status'),
  body('dueDate').optional().isISO8601().toDate().withMessage('Invalid date'),
];

module.exports = { registerValidation, loginValidation, createTaskValidation, updateTaskValidation };
