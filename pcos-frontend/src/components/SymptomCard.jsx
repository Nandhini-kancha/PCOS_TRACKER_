import { CheckCircle2, XCircle, Clock, AlertCircle, ShieldCheck } from "lucide-react";

export default function SymptomCard({ symptom }) {
  // 1. Define keys that are NOT symptoms to exclude them from the tags list
  const metadataKeys = [
    "_id", "__v", "age", "bmi", "cycle_length", 
    "pcos_risk", "probability", "timestamp"
  ];

  // 2. Filter for active symptoms (where value is 1)
  const activeSymptoms = Object.entries(symptom).filter(
    ([key, value]) => value === 1 && !metadataKeys.includes(key)
  );

  // 3. Determine Risk Status for Styling
  const isHighRisk = symptom.pcos_risk === "Yes";
  const probabilityPercent = (symptom.probability * 100).toFixed(1);

  return (
    <div className="group bg-white border border-slate-100 p-5 rounded-2xl shadow-sm hover:shadow-md hover:border-purple-200 transition-all duration-300">
      
      {/* Header: Date and Risk Badge */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2 text-slate-400">
          <Clock className="w-3.5 h-3.5" />
          <span className="text-[10px] font-bold tracking-widest uppercase">
            {symptom.timestamp 
              ? new Date(symptom.timestamp).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) 
              : "Recent Log"}
          </span>
        </div>
        
        <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full border text-[10px] font-black uppercase tracking-tight ${
          isHighRisk 
          ? "bg-red-50 text-red-600 border-red-100" 
          : "bg-emerald-50 text-emerald-600 border-emerald-100"
        }`}>
          {isHighRisk ? <AlertCircle className="w-3 h-3" /> : <ShieldCheck className="w-3 h-3" />}
          Risk: {symptom.pcos_risk}
        </div>
      </div>

      {/* Symptom Tags Section */}
      <div className="mb-6">
        <p className="text-[10px] font-bold text-slate-400 uppercase mb-2 tracking-tighter">Reported Symptoms</p>
        <div className="flex flex-wrap gap-1.5">
          {activeSymptoms.length > 0 ? (
            activeSymptoms.map(([key], i) => (
              <span key={i} className="flex items-center gap-1 text-[11px] font-bold text-slate-600 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100 capitalize">
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                {key.replace(/_/g, ' ')}
              </span>
            ))
          ) : (
            <span className="flex items-center gap-1 text-[11px] font-medium text-slate-400 italic py-1">
              <XCircle className="w-3 h-3 text-slate-300" />
              No clinical symptoms flagged
            </span>
          )}
        </div>
      </div>

      {/* Probability Progress Bar */}
      <div className="pt-4 border-t border-slate-50">
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-[10px] font-bold text-slate-500 uppercase">AI Confidence</span>
          <span className={`text-[10px] font-black ${isHighRisk ? 'text-red-500' : 'text-emerald-500'}`}>
            {probabilityPercent}%
          </span>
        </div>
        <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
          <div 
            className={`h-full transition-all duration-1000 ${isHighRisk ? 'bg-red-500' : 'bg-emerald-500'}`}
            style={{ width: `${probabilityPercent}%` }}
          />
        </div>
      </div>

    </div>
  );
}