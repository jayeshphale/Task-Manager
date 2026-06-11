const { validationResult } = require('express-validator');
const ApiError = require('../utils/ApiError');
const taskService = require('../services/taskService');

const createTask = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return next(new ApiError(400, errors.array()[0].msg));

    const payload = { ...req.body, user: req.user.id };
    const task = await taskService.createTask(payload);
    res.status(201).json({ success: true, message: 'Task created successfully', data: task });
  } catch (err) {
    next(err);
  }
};

const getTasks = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    const tasks = await taskService.getTasks(req.user.id, filter);
    res.json({ success: true, message: 'Tasks fetched successfully', data: tasks });
  } catch (err) {
    next(err);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return next(new ApiError(400, errors.array()[0].msg));

    const task = await taskService.updateTask(req.params.id, req.user.id, req.body);
    res.json({ success: true, message: 'Task updated successfully', data: task });
  } catch (err) {
    next(err);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    await taskService.deleteTask(req.params.id, req.user.id);
    res.json({ success: true, message: 'Task deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = { createTask, getTasks, updateTask, deleteTask };
