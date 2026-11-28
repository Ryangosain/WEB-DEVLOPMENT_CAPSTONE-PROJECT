const mongoose = require('mongoose');

const exerciseItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Exercise name is required'], trim: true },
    sets: { type: Number, required: [true, 'Sets count is required'], min: 1 },
    reps: { type: Number, required: [true, 'Reps count is required'], min: 1 }
  },
  { _id: false }
);

const routineSchema = new mongoose.Schema(
  {
    member: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Member ID is required'],
      index: true
    },
    trainer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Trainer ID is required']
    },
    title: {
      type: String,
      required: [true, 'Routine title is required'],
      trim: true
    },
    exercises: {
      type: [exerciseItemSchema],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: 'At least one exercise is required'
      }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Routine', routineSchema);