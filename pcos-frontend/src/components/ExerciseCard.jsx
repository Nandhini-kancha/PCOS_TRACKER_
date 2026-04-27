import { useEffect, useState } from "react";
import { saveExerciseProgress } from "../api/api";

export default function ExerciseCard({ item, completedMap, refresh }) {
  const [done, setDone] = useState(false);

  // ✅ Sync with backend data
  useEffect(() => {
    if (completedMap[item.name]) {
      setDone(true);
    } else {
      setDone(false);
    }
  }, [completedMap, item.name]);

  // ✅ Save to backend
  const toggleDone = async () => {
    try {
      await saveExerciseProgress({
        exerciseName: item.name,
        completed: !done,
      });

      setDone(!done);
      refresh(); // re-fetch from backend
    } catch (err) {
      console.error("Failed to save progress", err);
    }
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-md space-y-2">
      
      {/* Image */}
      <div className="w-full aspect-[4/3] bg-gray-50 rounded-xl overflow-hidden flex items-center justify-center">
        <img
          src={item.image}
          alt={item.name}
          className="max-h-[90%] max-w-[90%] object-contain"
        />
      </div>

      {/* Header */}
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-lg">{item.name}</h3>
        <button
          onClick={toggleDone}
          className={`px-2 py-1 rounded text-sm ${
            done ? "bg-green-500 text-white" : "bg-gray-200"
          }`}
        >
          {done ? "Done" : "Mark Done"}
        </button>
      </div>

      <p className="text-sm"><b>Duration:</b> {item.duration}</p>
      <p className="text-gray-600 text-sm">{item.description}</p>

      <ol className="list-decimal ml-4 text-sm text-gray-700">
        {item.steps.map((step, i) => (
          <li key={i}>{step}</li>
        ))}
      </ol>
    </div>
  );
}