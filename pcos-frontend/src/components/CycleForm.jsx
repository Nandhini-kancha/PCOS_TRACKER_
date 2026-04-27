import { useState } from "react";
import { saveCycle } from "../api/api";

export default function CycleForm({ onSaved }) {
  const [lastPeriodDate, setLastPeriodDate] = useState("");
  const [cycleLength, setCycleLength] = useState(28);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    if (!lastPeriodDate) {
      setErrorMessage("Please select your last period date.");
      setLoading(false);
      return;
    }

    try {
      const res = await saveCycle({ lastPeriodDate, cycleLength });
      if (!res?.data) console.warn("No data returned from saveCycle");

      setLastPeriodDate("");
      setCycleLength(28);

      if (onSaved) onSaved();
    } catch (err) {
      console.error("Failed to save cycle:", err);
      setErrorMessage("API failed. Check backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-white rounded shadow space-y-2">
      <input
        type="date"
        value={lastPeriodDate}
        onChange={(e) => setLastPeriodDate(e.target.value)}
        className="border p-2 w-full rounded"
        required
      />
      <input
        type="number"
        min="15"
        max="45"
        value={cycleLength}
        onChange={(e) => setCycleLength(e.target.value)}
        className="border p-2 w-full rounded"
        placeholder="Cycle Length (days)"
      />
      {errorMessage && <p className="text-red-500 text-sm">{errorMessage}</p>}
      <button type="submit" disabled={loading} className="bg-purple-600 text-white px-4 py-2 rounded w-full">
        {loading ? "Saving..." : "Save Cycle"}
      </button>
    </form>
  );
}