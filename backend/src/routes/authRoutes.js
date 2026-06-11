const express = require('express');

const router = express.Router();
const authController = require('../controllers/authController');
const { registerValidation, loginValidation } = require('../middleware/validateRequest');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/register', registerValidation, authController.register);
router.post('/login', loginValidation, authController.login);

// profile
router.get('/me', authMiddleware, (req, res) => {
	res.json({ success: true, data: req.user });
});

module.exports = router;
