const User = require('../models/User');
const Routine = require('../models/Routine');

exports.getMyRoutine = async (req, res) => {
  try {
    const routines = await Routine.find({ member: req.user._id }).populate('trainer', 'name email');
    res.json({ success: true, routines });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getMembersForTrainer = async (req, res) => {
  try {
    const members = await User.find({ role: 'member' }).select('_id name email');
    res.json({ success: true, members });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createRoutine = async (req, res) => {
  try {
    const { memberId, title, exercises } = req.body;
    const routine = await Routine.create({
      member: memberId,
      trainer: req.user._id,
      title,
      exercises
    });
    res.status(201).json({ success: true, routine });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};