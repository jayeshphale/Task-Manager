const { validationResult } = require('express-validator');
const generateToken = require('../utils/generateToken');
const jwtConfig = require('../config/jwt');
const ApiError = require('../utils/ApiError');
const authService = require('../services/authService');

const register = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return next(new ApiError(400, errors.array()[0].msg));

    const { name, email, password } = req.body;
    const user = await authService.register({ name, email, password });

    const token = generateToken({ id: user.id }, process.env.JWT_SECRET, jwtConfig.expiresIn);
    res.status(201).json({ success: true, message: 'User registered successfully', data: { user, token } });
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return next(new ApiError(400, errors.array()[0].msg));

    const { email, password } = req.body;
    const user = await authService.login({ email, password });
    const token = generateToken({ id: user.id }, process.env.JWT_SECRET, jwtConfig.expiresIn);

    res.json({ success: true, message: 'Login successful', data: { user, token } });
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login };
