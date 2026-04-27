import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function CycleTrendChart({ data }) {
  // format data
  const formatted = data.map((item) => ({
    date: new Date(item.createdAt).toLocaleDateString(),
    cycle: item.cycle_length,
  }));

  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm border">
      <h3 className="font-bold mb-4 text-slate-800">
        Cycle Length Trend
      </h3>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={formatted}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="cycle" stroke="#7c3aed" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}