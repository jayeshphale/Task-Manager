const Task = require('../models/Task');
const ApiError = require('../utils/ApiError');

const createTask = async (data) => {
  return Task.create(data);
};

const getTasks = async (userId, filter = {}) => {
  const query = { user: userId, ...filter };
  return Task.find(query).sort({ createdAt: -1 });
};

const updateTask = async (id, userId, updates) => {
  const task = await Task.findOne({ _id: id, user: userId });
  if (!task) throw new ApiError(404, 'Task not found');

  Object.assign(task, updates);
  return task.save();
};

const deleteTask = async (id, userId) => {
  const res = await Task.deleteOne({ _id: id, user: userId });
  if (res.deletedCount === 0) throw new ApiError(404, 'Task not found');
  return true;
};

module.exports = { createTask, getTasks, updateTask, deleteTask };
