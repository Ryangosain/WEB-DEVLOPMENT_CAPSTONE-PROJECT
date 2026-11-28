const express = require('express');
const {
  createPlan,
  getPlans,
  subscribePlan,
  getRevenueReport,
  getExpiringSubscriptions
} = require('../controllers/planController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router
  .route('/')
  .get(getPlans)
  .post(protect, authorize('admin'), createPlan);

router.post('/subscribe', protect, authorize('member'), subscribePlan);
router.get('/report/revenue', protect, authorize('admin'), getRevenueReport);
router.get('/report/expiring', protect, authorize('admin'), getExpiringSubscriptions);

module.exports = router;