const express = require('express');
const { logWorkout, getProgressReport } = require('../controllers/workoutController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, authorize('member'), logWorkout);
router.get('/progress', protect, authorize('member'), getProgressReport);

module.exports = router;