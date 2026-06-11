const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Task = require('../models/Task');
const ApiError = require('../utils/ApiError');

const register = async ({ name, email, password }) => {
  const exists = await User.findOne({ email });
  if (exists) throw new ApiError(400, 'Email already registered');

  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);

  const user = await User.create({ name, email, password: hash });

  // create sample tasks for new user
  const sampleTasks = [
    { title: 'Complete Project Setup', description: 'Configure backend, frontend, and environment variables.', status: 'done', user: user._id },
    { title: 'Implement Authentication', description: 'Create JWT authentication and secure APIs.', status: 'in-progress', user: user._id },
    { title: 'Build Dashboard UI', description: 'Create task listing, filtering, and CRUD operations.', status: 'todo', user: user._id },
    { title: 'Deploy Application', description: 'Deploy backend to AWS EC2 using PM2.', status: 'todo', user: user._id },
    { title: 'Write Documentation', description: 'Prepare README, setup instructions, and API documentation.', status: 'todo', user: user._id },
  ]

  try {
    await Task.insertMany(sampleTasks)
  } catch (err) {
    // rollback user if tasks creation fails
    await User.deleteOne({ _id: user._id })
    throw new ApiError(500, 'Registration failed (unable to create sample tasks)')
  }

  return { id: user._id.toString(), name: user.name, email: user.email };
};

const login = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user) throw new ApiError(401, 'Invalid credentials');

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new ApiError(401, 'Invalid credentials');

  return { id: user._id, name: user.name, email: user.email };
};

module.exports = { register, login };
