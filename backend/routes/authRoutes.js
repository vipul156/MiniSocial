const express = require('express');
const authController = require('../controllers/authController');
const validateRequest = require('../middleware/validateRequest');
const { signupSchema, loginSchema } = require('../validation/authSchema');
const requireAuth = require('../middleware/requireAuth');

const router = express.Router();

router.post('/signup', validateRequest(signupSchema), authController.signup);
router.post('/login', validateRequest(loginSchema), authController.login);
router.get('/me', requireAuth, authController.getMe);

module.exports = router;
