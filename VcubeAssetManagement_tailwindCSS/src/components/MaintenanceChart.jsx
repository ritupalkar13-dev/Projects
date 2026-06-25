import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  CartesianGrid, ResponsiveContainer,Legend 
} from "recharts";

const data = [
  { week: "Week1", pending: 10, completed: 5 },
  { week: "Week2", pending: 8, completed: 12 },
  { week: "Week3", pending: 6, completed: 15 },
  { week: "Week4", pending: 4, completed: 18 },
];

const MaintenanceChart = () => {
  return (
    <div className="p-4">

      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="week" />
          <YAxis />
          <Tooltip />
          
          {/* Two bars */}
          <Bar dataKey="pending" fill="#F59E0B"  name="pending"/>
          <Bar dataKey="completed" fill="#10B981" name="completed"/>
          <Legend />
        </BarChart>
        
      </ResponsiveContainer>
    </div>
  );
};

export default MaintenanceChart;