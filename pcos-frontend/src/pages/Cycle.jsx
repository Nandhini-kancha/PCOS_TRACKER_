import { useEffect, useState } from "react";
import { getCycle, getPrediction } from "../api/api";
import CycleForm from "../components/CycleForm";
import { Calendar, Sparkles, Heart, RefreshCw } from "lucide-react";

export default function Cycle() {
  const [cycle, setCycle] = useState({});
  const [prediction, setPrediction] = useState({});
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      // 1️⃣ Fetch cycle data
      const c = await getCycle();
      setCycle(c.data || {});

      // 2️⃣ Fetch prediction data (optional)
      try {
        const p = await getPrediction();
        setPrediction(p.data || {});
      } catch (predError) {
        console.warn("Prediction failed:", predError);
        setPrediction({});
      }

    } catch (error) {
      console.error("Error loading cycle data:", error);
      setCycle({});
      setPrediction({});
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "-";
    return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  };

  // Use backend prediction if available, fallback to local calculation
  const nextPeriodDate = cycle.predictedNextPeriod
    ? formatDate(cycle.predictedNextPeriod)
    : "-";

  const fertileRange = cycle.fertileWindow
    ? `${formatDate(cycle.fertileWindow.start)} - ${formatDate(cycle.fertileWindow.end)}`
    : "-";

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto min-h-screen bg-slate-50/30">
      <header className="mb-10">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Cycle Tracking</h1>
        <p className="text-slate-500 font-medium">Manage your menstrual health data and view AI insights.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Input Form */}
        <div className="lg:col-span-5 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <CycleForm onSaved={loadData} />
        </div>

        {/* Right Side: Insights */}
        <div className="lg:col-span-7">
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-8">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Calendar className="w-5 h-5 text-purple-600" />
              </div>
              <h2 className="text-xl font-bold text-slate-800 tracking-tight">Cycle Insights</h2>
            </div>

            {loading ? (
              <p className="text-center text-gray-500">Loading data...</p>
            ) : (
              <div className="grid grid-cols-2 gap-y-10 gap-x-6">
                <div className="space-y-1.5">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">Last Period</span>
                  <p className="text-lg font-bold text-slate-700">{formatDate(cycle.lastPeriodDate)}</p>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">Cycle Length</span>
                  <p className="text-lg font-bold text-slate-700">
                    {cycle.cycleLength || "-"} <span className="text-sm font-medium text-slate-400">days</span>
                  </p>
                </div>

                <div className="space-y-1.5 border-t pt-6 border-slate-50">
                  <span className="text-[10px] font-black uppercase tracking-widest text-purple-500 flex items-center gap-1.5">
                    <RefreshCw className="w-3 h-3" /> Predicted Next
                  </span>
                  <p className="text-xl font-black text-slate-900 tracking-tight">{nextPeriodDate}</p>
                </div>

                <div className="space-y-1.5 border-t pt-6 border-slate-50">
                  <span className="text-[10px] font-black uppercase tracking-widest text-rose-500 flex items-center gap-1.5">
                    <Heart className="w-3 h-3 fill-rose-500" /> Fertile Window
                  </span>
                  <p className="text-xl font-black text-slate-900 tracking-tight">{fertileRange}</p>
                </div>
              </div>
            )}

            <div className="mt-10 p-4 bg-purple-50 rounded-2xl border border-purple-100 flex items-start gap-3">
              <Sparkles className="w-4 h-4 text-purple-500 mt-0.5" />
              <p className="text-xs text-purple-700 leading-relaxed font-medium">
                <strong>Pro Tip:</strong> Your fertile window is an estimate based on your average {cycle.cycleLength || 28}-day cycle.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}