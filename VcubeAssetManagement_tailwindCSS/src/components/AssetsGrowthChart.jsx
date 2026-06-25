import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  CartesianGrid, ResponsiveContainer
} from "recharts";

const data = [
  { month: "Jan", assets: 20 },
  { month: "Feb", assets: 35 },
  { month: "Mar", assets: 50 },
  { month: "Apr", assets: 45 },
  { month: "May", assets: 60 },
  { month: "Jun", assets: 80 },
];

const AssetsGrowthChart = () => {
  return (
    <div className="p-4">
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="assets" stroke="#3b82f6" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AssetsGrowthChart;