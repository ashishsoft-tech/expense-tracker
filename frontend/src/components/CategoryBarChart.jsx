import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Cell } from 'recharts';
import { CATEGORY_COLORS } from '../utils/storage';

const CategoryBarChart = ({ categoryTotals }) => {
  const data = Object.entries(categoryTotals).map(([category, amount]) => ({ category, amount }));

  if (data.length === 0) {
    return <div className="flex items-center justify-center h-64 text-gray-400 text-sm">No data to display yet</div>;
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="category" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} />
        <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
        <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
          {data.map((entry) => (
            <Cell key={entry.category} fill={CATEGORY_COLORS[entry.category] || '#6b7280'} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default CategoryBarChart;
