import { useEffect, useState } from "react";
import { getFoodRecommendation } from "../api/api";

export default function FoodSidebar({ prediction, latestData, diet }) {
  const [foodPlan, setFoodPlan] = useState(null);
  const [loading, setLoading] = useState(false);

  const getPCOSType = () => {
    if (!prediction?.Probability) return "NORMAL_PCOS";

    if (prediction.Probability >= 0.66) {
      if (latestData?.bmi < 25) return "LEAN_PCOS";
      return "HORMONE_BALANCE";
    }

    if (prediction.Probability >= 0.33) return "NORMAL_PCOS";
    return "NORMAL_PCOS";
  };

  const fetchFood = async () => {
    if (!prediction || !latestData) return;

    setLoading(true);
    try {
      const payload = {
        pcos_type: getPCOSType(),
        probability: prediction.Probability,
        bmi: latestData.bmi,
        diet: diet,
        symptoms: latestData,
      };

      const res = await getFoodRecommendation(payload);
      setFoodPlan(res.data);
    } catch (err) {
      console.error("Food API failed:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFood();
  }, [prediction, diet]);

  if (loading) return <p className="p-4">Loading food plan...</p>;
  if (!foodPlan) return <p className="p-4">No food plan</p>;

  return (
    <div className="bg-white p-4 rounded-xl shadow space-y-4">
      <h2 className="text-xl font-bold text-purple-700">Food Plan</h2>

      console.log("Prediction:", prediction);
      console.log("LatestData:", latestData);

      {Object.entries(foodPlan).map(([meal, items]) => (
        <div key={meal}>
          <h3 className="font-semibold capitalize">{meal}</h3>
          <ul className="list-disc ml-5">
            {items.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}