// src/controllers/cycleController.js

import Cycle from '../models/Cycle.js';

// Create or update cycle data
export const saveCycle = async (req, res) => {
  const { lastPeriodDate, cycleLength } = req.body;
  const userId = req.user.id;

  if (!lastPeriodDate) {
    return res.status(400).json({ message: 'lastPeriodDate is required' });
  }

  try {
    // calculate predicted next period
    const nextPeriod = new Date(lastPeriodDate);
    nextPeriod.setDate(nextPeriod.getDate() + (cycleLength || 28));

    // fertile window: ovulation ~14 days before next period
    const fertileStart = new Date(nextPeriod);
    fertileStart.setDate(fertileStart.getDate() - 18);
    const fertileEnd = new Date(nextPeriod);
    fertileEnd.setDate(fertileEnd.getDate() - 12);

    let cycle = await Cycle.findOne({ user: userId });

    if (cycle) {
      cycle.lastPeriodDate = lastPeriodDate;
      cycle.cycleLength = cycleLength || 28;
      cycle.predictedNextPeriod = nextPeriod;
      cycle.fertileWindow = { start: fertileStart, end: fertileEnd };
      await cycle.save();
    } else {
      cycle = await Cycle.create({
        user: userId,
        lastPeriodDate,
        cycleLength: cycleLength || 28,
        predictedNextPeriod: nextPeriod,
        fertileWindow: { start: fertileStart, end: fertileEnd }
      });
    }

    res.status(200).json(cycle);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// Get user's cycle data
export const getCycle = async (req, res) => {
  try {
    const cycle = await Cycle.findOne({ user: req.user.id });
    if (!cycle) return res.status(404).json({ message: 'Cycle data not found' });
    res.status(200).json(cycle);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// Get improved prediction based on historical cycles
export const getPrediction = async (req, res) => {
  try {
    // get all cycles of the user
    const cycles = await Cycle.find({ user: req.user.id }).sort({ lastPeriodDate: 1 });
    if (!cycles.length) return res.status(404).json({ message: 'No cycles found' });

    // calculate average cycle length
    let totalLength = 0;
    for (let i = 1; i < cycles.length; i++) {
      totalLength += (cycles[i].lastPeriodDate - cycles[i-1].lastPeriodDate) / (1000*60*60*24);
    }
    const avgCycleLength = cycles.length > 1 ? Math.round(totalLength / (cycles.length - 1)) : cycles[0].cycleLength;

    // predicted next period
    const lastCycle = cycles[cycles.length - 1];
    const predictedNextPeriod = new Date(lastCycle.lastPeriodDate);
    predictedNextPeriod.setDate(predictedNextPeriod.getDate() + avgCycleLength);

    // fertile window (ovulation ~14 days before next period)
    const fertileStart = new Date(predictedNextPeriod);
    fertileStart.setDate(fertileStart.getDate() - 18); // 18 days before next
    const fertileEnd = new Date(predictedNextPeriod);
    fertileEnd.setDate(fertileEnd.getDate() - 12); // 12 days before next

    res.status(200).json({
      predictedNextPeriod,
      avgCycleLength,
      fertileWindow: { start: fertileStart, end: fertileEnd }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

export const getUpcomingEvents = async (req, res) => {
  try {
    const cycle = await Cycle.findOne({ user: req.user.id });
    if (!cycle) return res.status(404).json({ message: 'No cycle data found' });

    const today = new Date();

    const daysUntilNextPeriod = Math.ceil((cycle.predictedNextPeriod - today) / (1000*60*60*24));
    const daysUntilFertileStart = Math.ceil((cycle.fertileWindow.start - today) / (1000*60*60*24));

    res.status(200).json({
      nextPeriod: { date: cycle.predictedNextPeriod, inDays: daysUntilNextPeriod },
      fertileWindow: { start: cycle.fertileWindow.start, end: cycle.fertileWindow.end, startsInDays: daysUntilFertileStart }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// Get reminders for upcoming period and fertile window
export const getReminders = async (req, res) => {
  try {
    const cycle = await Cycle.findOne({ user: req.user.id });
    if (!cycle) return res.status(404).json({ message: 'No cycle data found' });

    const today = new Date();

    const daysUntilNextPeriod = Math.ceil((cycle.predictedNextPeriod - today) / (1000 * 60 * 60 * 24));
    const daysUntilFertileStart = Math.ceil((cycle.fertileWindow.start - today) / (1000 * 60 * 60 * 24));
    const daysUntilFertileEnd = Math.ceil((cycle.fertileWindow.end - today) / (1000 * 60 * 60 * 24));

    res.status(200).json({
      nextPeriod: { date: cycle.predictedNextPeriod, inDays: daysUntilNextPeriod },
      fertileWindow: {
        start: cycle.fertileWindow.start,
        end: cycle.fertileWindow.end,
        startsInDays: daysUntilFertileStart,
        endsInDays: daysUntilFertileEnd
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};