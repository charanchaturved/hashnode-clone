const express = require('express');
const router = express.Router();
const { getUserProfile, updateProfile } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.put('/me', protect, updateProfile);
router.get('/:id', getUserProfile);

module.exports = router;