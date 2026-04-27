import ExerciseProgress from "../models/ExerciseProgress.js";

// ✅ Save / update progress
export const saveProgress = async (req, res) => {
  try {
    const { exerciseName, completed } = req.body;

    const progress = await ExerciseProgress.findOneAndUpdate(
      {
        userId: req.user.id,
        exerciseName,
      },
      { completed },
      { new: true, upsert: true }
    );

    res.json(progress);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Get all progress
export const getProgress = async (req, res) => {
  try {
    const data = await ExerciseProgress.find({
      userId: req.user.id,
    });

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};