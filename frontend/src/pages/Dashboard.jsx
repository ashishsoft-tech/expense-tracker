import { useState } from 'react';
import { useExpenses } from '../context/ExpenseContext';
import ExpenseForm from '../components/ExpenseForm';
import SummaryCards from '../components/SummaryCards';
import CategoryPieChart from '../components/CategoryPieChart';
import CategoryBarChart from '../components/CategoryBarChart';
import ExpenseList from '../components/ExpenseList';
import EditExpenseModal from '../components/EditExpenseModal';
import { CATEGORY_COLORS } from '../utils/storage';

const Dashboard = () => {
  const { expenses, categoryTotals, totalSpent } = useExpenses();
  const [editingExpense, setEditingExpense] = useState(null);
  const [chartView, setChartView] = useState('pie');

  const topCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0]?.[0];
  const recentExpenses = [...expenses]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>

      <ExpenseForm />

      <div className="mt-6">
        <SummaryCards totalSpent={totalSpent} count={expenses.length} topCategory={topCategory} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <div className="flex justify-between items-center mb-2">
            <h2 className="font-semibold text-gray-800">Category-wise Spending</h2>
            <div className="flex gap-2 text-xs">
              <button
                onClick={() => setChartView('pie')}
                className={`px-3 py-1 rounded-full ${chartView === 'pie' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600'}`}
              >
                Pie
              </button>
              <button
                onClick={() => setChartView('bar')}
                className={`px-3 py-1 rounded-full ${chartView === 'bar' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600'}`}
              >
                Bar
              </button>
            </div>
          </div>
          {chartView === 'pie' ? (
            <CategoryPieChart categoryTotals={categoryTotals} />
          ) : (
            <CategoryBarChart categoryTotals={categoryTotals} />
          )}
        </div>

        <div className="card p-5">
          <h2 className="font-semibold text-gray-800 mb-3">Category Breakdown</h2>
          <div className="space-y-2">
            {Object.entries(categoryTotals).length === 0 && (
              <p className="text-gray-400 text-sm">No expenses recorded yet.</p>
            )}
            {Object.entries(categoryTotals)
              .sort((a, b) => b[1] - a[1])
              .map(([category, amount]) => (
                <div key={category} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: CATEGORY_COLORS[category] }} />
                    <span className="text-sm text-gray-700">{category}</span>
                  </div>
                  <span className="font-medium text-gray-800">${amount.toFixed(2)}</span>
                </div>
              ))}
          </div>

          <h2 className="font-semibold text-gray-800 mt-6 mb-3">Recent Entries</h2>
          <div className="space-y-2">
            {recentExpenses.length === 0 && <p className="text-gray-400 text-sm">No recent entries.</p>}
            {recentExpenses.map((e) => (
              <div key={e.id} className="flex items-center justify-between text-sm">
                <span className="text-gray-600">{e.note || e.category} <span className="text-xs text-gray-400">({e.category})</span></span>
                <span className="font-medium text-gray-800">${e.amount.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">All Entries</h2>
        <ExpenseList onEdit={setEditingExpense} />
      </div>

      <EditExpenseModal expense={editingExpense} onClose={() => setEditingExpense(null)} />
    </div>
  );
};

export default Dashboard;
