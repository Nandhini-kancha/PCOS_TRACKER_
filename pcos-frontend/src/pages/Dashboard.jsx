import { useState, useEffect } from "react";
import { getSymptoms, getPrediction, getCycle } from "../api/api";
import SymptomForm from "../components/SymptomForm";
import CycleTrendChart from "../components/CycleTrendChart";
import { useNavigate } from "react-router-dom";
import FoodSidebar from "../components/FoodSidebar";

export default function Dashboard() {
  const [symptoms, setSymptoms] = useState([]);
  const [prediction, setPrediction] = useState(null);
  const [cycleData, setCycleData] = useState(null);
  const [latestData, setLatestData] = useState(null); // ✅ REQUIRED
  const [loading, setLoading] = useState(true);
  const [diet, setDiet] = useState("veg");

  const navigate = useNavigate();

  const getRiskLevel = (probability) => {
    if (probability === null || probability === undefined) return "Unknown";
    if (probability < 0.33) return "Low";
    if (probability < 0.66) return "Medium";
    return "High";
  };

  // Fetch all data
  const fetchAllData = async () => {
    setLoading(true);
    try {
      const symptomRes = await getSymptoms();
      const symptomList = Array.isArray(symptomRes.data) ? symptomRes.data : [];
      setSymptoms(symptomList);

      if (symptomList.length > 0) {
        const sorted = [...symptomList].sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        const latest = sorted[0];

        setLatestData(latest); // ✅ IMPORTANT

        const predRes = await getPrediction(latest);
        if (predRes?.data) setPrediction(predRes.data);
        else setPrediction(null);
      } else {
        setPrediction(null);
        setLatestData(null);
      }

      const cycleRes = await getCycle();
      if (cycleRes?.data) setCycleData(cycleRes.data);
      else setCycleData(null);

    } catch (err) {
      console.error("Failed to fetch dashboard data:", err);
      setSymptoms([]);
      setPrediction(null);
      setCycleData(null);
      setLatestData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  const handleExercisePlan = () => {
    let planType = "MAINTENANCE";

    if (prediction?.Probability >= 0.66) {
      planType = "HORMONE_BALANCE";
    }

    if (latestData?.bmi > 25) {
      planType = "WEIGHT_LOSS";
    }

    localStorage.setItem("planType", planType);
    navigate("/exercise");
  };

  if (loading) {
    return <p className="p-6">Loading Dashboard...</p>;
  }

  return (
    <main className="flex-1 p-4 md:p-8 bg-slate-50 min-h-screen overflow-y-auto">

      <header className="mb-10 flex justify-between items-center">
        <h1 className="text-3xl font-black">Health Dashboard</h1>
        <button
          onClick={fetchAllData}
          className="bg-white border px-4 py-2 rounded"
        >
          Refresh
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* ✅ LEFT COLUMN */}
        <div className="lg:col-span-4 space-y-6">

          <SymptomForm onSaved={fetchAllData} />

          {/* Diet selector */}
          <div className="bg-white p-4 rounded shadow">
            <label className="font-bold">Diet Preference</label>
            <select
              value={diet}
              onChange={(e) => setDiet(e.target.value)}
              className="border p-2 w-full mt-2"
            >
              <option value="veg">Vegetarian</option>
              <option value="nonVeg">Non-Vegetarian</option>
            </select>
          </div>

          {/* ✅ Food Sidebar */}
          <FoodSidebar
            prediction={prediction}
            latestData={latestData}
            diet={diet}
          />

        </div>

        {/* ✅ RIGHT COLUMN */}
        <div className="lg:col-span-8 space-y-6">

          {prediction && (
            <div className="p-4 border rounded">
              <h3 className="font-bold text-lg">
                PCOS Risk: {getRiskLevel(prediction.Probability)}
              </h3>
              <p>
                Probability: {(prediction.Probability * 100).toFixed(1)}%
              </p>
            </div>
          )}

          {symptoms.length > 0 && (
            <CycleTrendChart data={symptoms} />
          )}

          <button
            onClick={handleExercisePlan}
            className="bg-purple-600 text-white px-4 py-2 rounded mt-4"
          >
            Go to Exercise Plan
          </button>

        </div>

      </div>
    </main>
  );
}