import { useEffect, useState } from "react";
import { getSymptoms, deleteSymptom } from "../api/api";
import { ClipboardList, Filter } from "lucide-react";

export default function Symptoms() {
  const [symptoms, setSymptoms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
  getSymptoms()
    .then((res) => {
      console.log("FULL RESPONSE:", res);
      console.log("DATA:", res.data);

      // handle BOTH cases safely
      const data = Array.isArray(res.data)
        ? res.data
        : res.data.data;

      setSymptoms(data || []);
      setIsLoading(false);
    })
    .catch((err) => {
      console.error(err);
      setIsLoading(false);
    });
}, []);

  // DELETE FUNCTION
  const handleDelete = async (id) => {
    try {
      await deleteSymptom(id);
      setSymptoms((prev) => prev.filter((s) => s._id !== id));
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  // safer boolean conversion
  const toYesNo = (val) => (Number(val) == 1 ? "Yes" : "No");

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto min-h-screen bg-slate-50">
      
      {/* Header */}
      <header className="mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-slate-900">
            Detailed Log History
          </h1>
          <p className="text-slate-500">
            A timeline of your recorded symptoms.
          </p>
        </div>

        <button className="p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-100">
          <Filter className="w-4 h-4 text-slate-600" />
        </button>
      </header>

      {/* Loading */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
          <p className="mt-4 text-slate-400 text-sm">
            Fetching your logs...
          </p>
        </div>

      ) : symptoms.length === 0 ? (

        /* Empty State */
        <div className="bg-white p-16 rounded-3xl text-center border border-dashed border-slate-200 flex flex-col items-center">
          <div className="bg-slate-100 p-4 rounded-full mb-4">
            <ClipboardList className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-bold text-slate-800">
            No logs found
          </h3>
          <p className="text-slate-500 mt-2 text-sm">
            Start adding symptoms to see them here.
          </p>
        </div>

      ) : (

        /* Data Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {symptoms.map((s) => (
            <div
              key={s._id}
              className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition"
            >
              
              {/* Date + Delete */}
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs text-slate-400">
                  {s.createdAt
                    ? new Date(s.createdAt).toLocaleDateString()
                    : "No Date"}
                </span>

                <button
                  onClick={() => handleDelete(s._id)}
                  className="text-xs text-red-500 hover:text-red-700"
                >
                  Delete
                </button>
              </div>

              {/* Data */}
              <div className="space-y-1 text-sm">
                <p><b>Age:</b> {s.age ?? "N/A"}</p>
                <p><b>BMI:</b> {s.bmi ?? "N/A"}</p>

                {/* handle both naming cases */}
                <p>
                  <b>Cycle:</b>{" "}
                  {s.cycle_length ?? s.cycleLength ?? "N/A"}
                </p>

                <p><b>Weight Gain:</b> {toYesNo(s.weight_gain)}</p>
                <p><b>Hair Growth:</b> {toYesNo(s.hair_growth)}</p>
                <p><b>Skin Darkening:</b> {toYesNo(s.skin_darkening)}</p>
                <p><b>Hair Loss:</b> {toYesNo(s.hair_loss)}</p>
                <p><b>Pimples:</b> {toYesNo(s.pimples)}</p>
                <p><b>Fast Food:</b> {toYesNo(s.fast_food)}</p>
                <p><b>Exercise:</b> {toYesNo(s.exercise)}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}