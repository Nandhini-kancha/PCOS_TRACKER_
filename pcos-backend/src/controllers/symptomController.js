import Symptom from "../models/Symptom.js";

// ✅ SAVE
export const saveSymptom = async (req, res) => {
  try {
    console.log("Incoming data:", req.body);

    const newSymptom = await Symptom.create({
      ...req.body,
      userId: req.user.id, // use ONE field consistently
    });

    res.status(201).json(newSymptom);
  } catch (error) {
    console.error("SAVE ERROR:", error);
    res.status(500).json({ message: "Server Error" });
  }
};


// ✅ GET
export const getSymptoms = async (req, res) => {
  try {
    const symptomHistory = await Symptom
      .find({ userId: req.user.id }) // 🔥 FIX: filter by user
      .sort({ createdAt: -1 });

    console.log("Fetched history:", symptomHistory);

    res.status(200).json(symptomHistory);
  } catch (error) {
    console.error("FETCH ERROR:", error);
    res.status(500).json({ message: "Server Error" });
  }
};


// ✅ DELETE
export const deleteSymptom = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Symptom.findOneAndDelete({
      _id: id,
      userId: req.user.id, // 🔥 secure delete
    });

    if (!deleted) {
      return res.status(404).json({ message: "Symptom not found" });
    }

    res.json({ message: "Deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


// ✅ ANALYTICS
export const getSymptomAnalytics = async (req, res) => {
  try {
    const symptoms = await Symptom.find({ userId: req.user.id });

    if (!symptoms.length) {
      return res.status(404).json({ message: "No symptom data found" });
    }

    const count = {
      weight_gain: 0,
      hair_growth: 0,
      skin_darkening: 0,
      hair_loss: 0,
      pimples: 0,
    };

    symptoms.forEach((entry) => {
      if (entry.weight_gain) count.weight_gain++;
      if (entry.hair_growth) count.hair_growth++;
      if (entry.skin_darkening) count.skin_darkening++;
      if (entry.hair_loss) count.hair_loss++;
      if (entry.pimples) count.pimples++;
    });

    res.status(200).json(count);
  } catch (error) {
    console.error("ANALYTICS ERROR:", error);
    res.status(500).json({ message: "Server Error" });
  }
};