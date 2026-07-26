import { FaTrash, FaEdit, FaReceipt } from 'react-icons/fa';
import { useExpenses } from '../context/ExpenseContext';
import { CATEGORY_COLORS } from '../utils/storage';
import EmptyState from './EmptyState';

const ExpenseList = ({ onEdit }) => {
  const { filteredExpenses, deleteExpense } = useExpenses();

  if (filteredExpenses.length === 0) {
    return <EmptyState icon={<FaReceipt />} title="No expenses found" subtitle="Add a new expense or adjust your filters." />;
  }

  const handleDelete = (id) => {
    if (window.confirm('Delete this expense entry?')) deleteExpense(id);
  };

  return (
    <div className="card divide-y divide-gray-100">
      {filteredExpenses.map((e) => (
        <div key={e.id} className="flex items-center justify-between p-4 hover:bg-gray-50">
          <div className="flex items-center gap-3">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: CATEGORY_COLORS[e.category] || '#6b7280' }}
            />
            <div>
              <p className="font-medium text-gray-800">
                {e.note || e.category}
                <span className="ml-2 text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{e.category}</span>
              </p>
              <p className="text-xs text-gray-400">{new Date(e.date).toLocaleDateString()}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-semibold text-gray-800">${e.amount.toFixed(2)}</span>
            <button onClick={() => onEdit(e)} className="text-gray-400 hover:text-blue-600" title="Edit">
              <FaEdit />
            </button>
            <button onClick={() => handleDelete(e.id)} className="text-gray-400 hover:text-red-600" title="Delete">
              <FaTrash />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ExpenseList;
