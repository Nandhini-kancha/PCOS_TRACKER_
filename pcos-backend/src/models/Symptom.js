import mongoose from "mongoose";

const symptomSchema = new mongoose.Schema(
  {
    // 🔐 Link to user
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // 🔢 Core inputs
    age: {
      type: Number,
      required: true,
      min:10,
      max:60
    },
    bmi: {
      type: Number,
      required: true,
      min:10,
      max:50
    },
    cycle_length: {
      type: Number,
      required: true,
      min:10,
      max:100
    },

    // 📊 Symptoms (0 = No, 1 = Yes)
    weight_gain: {
      type: Number,
      enum: [0, 1],
      default: 0,
    },
    hair_growth: {
      type: Number,
      enum: [0, 1],
      default: 0,
    },
    skin_darkening: {
      type: Number,
      enum: [0, 1],
      default: 0,
    },
    hair_loss: {
      type: Number,
      enum: [0, 1],
      default: 0,
    },
    pimples: {
      type: Number,
      enum: [0, 1],
      default: 0,
    },
    fast_food: {
      type: Number,
      enum: [0, 1],
      default: 0,
    },
    exercise: {
      type: Number,
      enum: [0, 1],
      default: 0,
    },
  },
  {
    timestamps: true, // adds createdAt, updatedAt
  }
);

export default mongoose.model("Symptom", symptomSchema);