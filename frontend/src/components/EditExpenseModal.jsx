import { useEffect, useState } from 'react';
import { FaTimes } from 'react-icons/fa';
import { useExpenses } from '../context/ExpenseContext';
import { CATEGORIES } from '../utils/storage';

const EditExpenseModal = ({ expense, onClose }) => {
  const { updateExpense } = useExpenses();
  const [form, setForm] = useState({ amount: '', category: 'Food', date: '', note: '' });

  useEffect(() => {
    if (expense) {
      setForm({
        amount: expense.amount,
        category: expense.category,
        date: expense.date,
        note: expense.note,
      });
    }
  }, [expense]);

  if (!expense) return null;

  const handleSave = () => {
    const parsedAmount = parseFloat(form.amount);
    if (!parsedAmount || parsedAmount <= 0) return;
    updateExpense(expense.id, { ...form, amount: parsedAmount });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-xl w-full max-w-md" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="font-semibold text-gray-800">Edit Expense</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700"><FaTimes /></button>
        </div>
        <div className="p-4 space-y-3">
          <input
            type="number"
            step="0.01"
            className="input-field"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            placeholder="Amount ($)"
          />
          <select className="input-field" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <input type="date" className="input-field" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          <input className="input-field" placeholder="Note" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
        </div>
        <div className="flex justify-end gap-2 p-4 border-t">
          <button onClick={onClose} className="btn-secondary">Cancel</button>
          <button onClick={handleSave} className="btn-primary">Save Changes</button>
        </div>
      </div>
    </div>
  );
};

export default EditExpenseModal;
