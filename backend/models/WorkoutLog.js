const mongoose = require('mongoose');

const workoutLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
      index: true
    },
    date: {
      type: Date,
      default: Date.now,
      index: true
    },
    workout: {
      type: String,
      required: [true, 'Workout name is required'],
      trim: true
    },
    weightKg: {
      type: Number,
      min: [0, 'Weight cannot be negative']
    },
    bodyWeightKg: {
      type: Number,
      min: [0, 'Body weight cannot be negative']
    },
    notes: {
      type: String,
      trim: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('WorkoutLog', workoutLogSchema);