import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer
} from "recharts";

const data = [
  { name: "Electronics", value: 40 },
  { name: "Furniture", value: 25 },
  { name: "Vehicles", value: 20 },
  { name: "Others", value: 15 },
];

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"];
const renderLabel = ({ name, percent }) => {
  return `${name} ${(percent * 100).toFixed(0)}%`;
};
const AssetCategoryChart = () => {
  return (
    <div className="p-4">

      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={80}
            label={renderLabel}
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AssetCategoryChart;