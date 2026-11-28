const express = require('express');
const {
  getMyRoutine,
  getMembersForTrainer,
  createRoutine
} = require('../controllers/routineController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/my-routine', protect, authorize('member'), getMyRoutine);
router.get('/members', protect, authorize('trainer', 'admin'), getMembersForTrainer);
router.post('/', protect, authorize('trainer', 'admin'), createRoutine);

module.exports = router;