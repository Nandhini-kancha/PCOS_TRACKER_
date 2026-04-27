import { useState } from "react";
import { getPrediction, saveSymptom } from "../api/api";

export default function SymptomForm({ onSaved }) {
  const [formData, setFormData] = useState({
    age: "",
    bmi: "",
    cycle_length: "",
    weight_gain: 0,
    hair_growth: 0,
    skin_darkening: 0,
    hair_loss: 0,
    pimples: 0,
    fast_food: 0,
    exercise: 0,
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [prediction, setPrediction] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value === "" ? "" : Number(value),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    if (formData.age === "" || formData.bmi === "" || formData.cycle_length === "") {
      setErrorMessage("All numeric fields are required.");
      setLoading(false);
      return;
    }

    try {
      const payload = {
        ...formData,
        age: Number(formData.age),
        bmi: Number(formData.bmi),
        cycle_length: Number(formData.cycle_length),
      };

      // Save symptom in backend
      await saveSymptom(payload);

      // Get prediction
      const res = await getPrediction(payload);
      if (res?.data) setPrediction(res.data);

      // Notify Dashboard to refresh
      if (onSaved) onSaved();
    } catch (err) {
      console.error("FULL ERROR:", err);
      setErrorMessage("API failed. Check backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md space-y-4">
      <h3 className="text-lg font-bold text-purple-700">PCOS Risk Assessment</h3>

      {/* Numeric Inputs */}
      <div className="grid grid-cols-2 gap-4">
        <input name="age" type="number" placeholder="Age" value={formData.age} onChange={handleChange} required className="input" />
        <input name="bmi" type="number" step="0.1" placeholder="BMI" value={formData.bmi} onChange={handleChange} required className="input" />
        <input name="cycle_length" type="number" placeholder="Cycle Length" value={formData.cycle_length} onChange={handleChange} required className="input" />
      </div>

      {/* Boolean Inputs */}
      <div className="space-y-2">
        <label className="font-bold text-sm">Lifestyle & Symptoms</label>
        {[
          { label: "Weight Gain", name: "weight_gain" },
          { label: "Hair Growth", name: "hair_growth" },
          { label: "Skin Darkening", name: "skin_darkening" },
          { label: "Hair Loss", name: "hair_loss" },
          { label: "Pimples", name: "pimples" },
          { label: "Fast Food", name: "fast_food" },
          { label: "Exercise", name: "exercise" },
        ].map((item) => (
          <div key={item.name} className="flex justify-between">
            <span>{item.label}</span>
            <select name={item.name} value={formData[item.name]} onChange={handleChange}>
              <option value={0}>No</option>
              <option value={1}>Yes</option>
            </select>
          </div>
        ))}
      </div>

      {/* Error */}
      {errorMessage && <p className="text-red-500 text-sm">{errorMessage}</p>}

      {/* Submit */}
      <button type="submit" disabled={loading} className="w-full py-3 bg-purple-600 text-white rounded-xl">
        {loading ? "Analyzing..." : "Run AI Analysis"}
      </button>

      {/* Prediction */}
      {prediction && (
        <div className="mt-4 p-4 bg-gray-100 rounded-xl">
          <p><b>PCOS Risk:</b> {prediction.PCOS_Risk}</p>
          <p><b>Probability:</b> {prediction.Probability}</p>
        </div>
      )}
    </form>
  );
}