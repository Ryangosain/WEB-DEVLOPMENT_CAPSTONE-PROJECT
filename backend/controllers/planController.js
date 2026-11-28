const Plan = require('../models/Plan');
const Subscription = require('../models/Subscription');

exports.createPlan = async (req, res, next) => {
  try {
    const { name, durationInDays, price } = req.body;
    const plan = await Plan.create({ name, durationInDays, price });
    res.status(201).json({ success: true, plan });
  } catch (error) {
    next(error);
  }
};

exports.getPlans = async (req, res, next) => {
  try {
    const plans = await Plan.find();
    res.json({ success: true, count: plans.length, plans });
  } catch (error) {
    next(error);
  }
};

exports.subscribePlan = async (req, res, next) => {
  try {
    const { planId } = req.body;
    const plan = await Plan.findById(planId);
    if (!plan) {
      res.status(404);
      throw new Error('Plan not found');
    }

    const startDate = new Date();
    const expiryDate = new Date();
    expiryDate.setDate(startDate.getDate() + plan.durationInDays);

    const subscription = await Subscription.create({
      user: req.user._id,
      plan: planId,
      startDate,
      expiryDate
    });

    res.status(201).json({ success: true, subscription });
  } catch (error) {
    next(error);
  }
};

// Admin Query: Expiring memberships within next 7 days (Date Query)
exports.getExpiringSubscriptions = async (req, res, next) => {
  try {
    const today = new Date();
    const nextWeek = new Date();
    nextWeek.setDate(today.getDate() + 7);

    const expiring = await Subscription.find({
      expiryDate: { $gte: today, $lte: nextWeek }
    })
      .populate('user', 'name email')
      .populate('plan', 'name price');

    res.json({ success: true, count: expiring.length, expiring });
  } catch (error) {
    next(error);
  }
};

// Admin Aggregation Pipeline: Revenue & subscription count per plan
exports.getRevenueReport = async (req, res, next) => {
  try {
    const report = await Subscription.aggregate([
      {
        $lookup: {
          from: 'plans',
          localField: 'plan',
          foreignField: '_id',
          as: 'planDetails'
        }
      },
      { $unwind: '$planDetails' },
      {
        $group: {
          _id: '$planDetails.name',
          totalSubscriptions: { $sum: 1 },
          totalRevenue: { $sum: '$planDetails.price' }
        }
      },
      { $sort: { totalRevenue: -1 } }
    ]);

    res.json({ success: true, report });
  } catch (error) {
    next(error);
  }
};