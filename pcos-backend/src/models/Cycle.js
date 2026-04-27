import { Schema, model } from 'mongoose';

const cycleSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  lastPeriodDate: { type: Date, required: true },
  cycleLength: { type: Number, default: 28 }, // default cycle length
  predictedNextPeriod: { type: Date },
  fertileWindow: {
    start: { type: Date },
    end: { type: Date }
  },
}, { timestamps: true });

export default model('Cycle', cycleSchema);