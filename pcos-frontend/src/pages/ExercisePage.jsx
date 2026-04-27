import { useEffect, useState, useCallback } from "react";
import { getExercisePlan } from "../data/exercisePlan";
import ExerciseCard from "../components/ExerciseCard";
import { getExerciseProgress } from "../api/api";

export default function ExercisePage() {
  const [plan, setPlan] = useState({ yoga: [], workouts: [] });
  const [loading, setLoading] = useState(true);
  const [completedMap, setCompletedMap] = useState({});
  const [error, setError] = useState(null);

  // Aggregate all plans (avoid duplicates)
  const getAllPlans = () => {
    const types = ["HORMONE_BALANCE", "WEIGHT_LOSS", "MAINTENANCE"];

    let yogaMap = new Map();
    let workoutMap = new Map();

    types.forEach((type) => {
      const data = getExercisePlan(type);

      data.yoga.forEach((item) => {
        yogaMap.set(item.name, item);
      });

      data.workouts.forEach((item) => {
        workoutMap.set(item.name, item);
      });
    });

    return {
      yoga: Array.from(yogaMap.values()),
      workouts: Array.from(workoutMap.values()),
    };
  };

  // Fetch progress (memoized to avoid unnecessary re-creation)
  const fetchProgress = useCallback(async () => {
    try {
      const res = await getExerciseProgress();

      const map = {};
      res.data.forEach((item) => {
        map[item.exerciseName] = item.completed;
      });

      setCompletedMap(map);
    } catch (err) {
      console.error("Progress fetch failed:", err);
      setError("Failed to load progress");
    }
  }, []);

  useEffect(() => {
    const init = async () => {
      try {
        const stored = localStorage.getItem("planType");

        if (stored) {
          setPlan(getExercisePlan(stored));
        } else {
          setPlan(getAllPlans());
        }

        await fetchProgress();
      } catch (err) {
        console.error("Initialization error:", err);
        setError("Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    init();
  }, [fetchProgress]);

  // UI states
  if (loading) {
    return <p className="p-6">Loading...</p>;
  }

  if (error) {
    return <p className="p-6 text-red-500">{error}</p>;
  }

  if (!plan.yoga.length && !plan.workouts.length) {
    return <p className="p-6">No plan available</p>;
  }

  return (
    <main className="p-6 bg-slate-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Exercise Plan</h1>

      {/* Yoga Section */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4 text-purple-700">Yoga</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {plan.yoga.map((item) => (
            <ExerciseCard
              key={item.name}
              item={item}
              completedMap={completedMap}
              refresh={fetchProgress}
            />
          ))}
        </div>
      </section>

      {/* Workout Section */}
      <section>
        <h2 className="text-xl font-semibold mb-4 text-purple-700">
          Workouts
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {plan.workouts.map((item) => (
            <ExerciseCard
              key={item.name}
              item={item}
              completedMap={completedMap}
              refresh={fetchProgress}
            />
          ))}
        </div>
      </section>
    </main>
  );
}