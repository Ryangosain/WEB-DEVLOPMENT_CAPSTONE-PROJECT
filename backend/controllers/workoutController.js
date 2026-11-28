const WorkoutLog = require('../models/WorkoutLog');

exports.logWorkout = async (req, res, next) => {
  try {
    const { workout, weightKg, bodyWeightKg, notes, date } = req.body;

    const log = await WorkoutLog.create({
      user: req.user._id,
      workout,
      weightKg,
      bodyWeightKg,
      notes,
      date: date || new Date()
    });

    res.status(201).json({ success: true, log });
  } catch (error) {
    next(error);
  }
};

// Aggregation Pipeline: Member Progress Report per Workout
exports.getProgressReport = async (req, res, next) => {
  try {
    const progress = await WorkoutLog.aggregate([
      { $match: { user: req.user._id } },
      {
        $group: {
          _id: '$workout',
          avgWeight: { $avg: '$weightKg' },
          maxWeight: { $max: '$weightKg' },
          minWeight: { $min: '$weightKg' },
          totalSessions: { $sum: 1 }
        }
      },
      { $sort: { totalSessions: -1 } }
    ]);

    res.json({ success: true, progress });
  } catch (error) {
    next(error);
  }
};