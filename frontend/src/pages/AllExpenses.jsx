import { useState } from 'react';
import { useExpenses } from '../context/ExpenseContext';
import FilterBar from '../components/FilterBar';
import ExpenseList from '../components/ExpenseList';
import EditExpenseModal from '../components/EditExpenseModal';

const AllExpenses = () => {
  const { filteredExpenses, totalSpent } = useExpenses();
  const [editingExpense, setEditingExpense] = useState(null);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">All Expenses</h1>
        <div className="text-right">
          <p className="text-sm text-gray-500">Filtered Total</p>
          <p className="text-xl font-bold text-primary-600">${totalSpent.toFixed(2)}</p>
        </div>
      </div>

      <FilterBar />

      <p className="text-sm text-gray-500 mb-3">{filteredExpenses.length} result(s)</p>

      <ExpenseList onEdit={setEditingExpense} />

      <EditExpenseModal expense={editingExpense} onClose={() => setEditingExpense(null)} />
    </div>
  );
};

export default AllExpenses;
