import { useState } from 'react';
import { FaPlus } from 'react-icons/fa';
import { useExpenses } from '../context/ExpenseContext';
import { CATEGORIES } from '../utils/storage';

const todayStr = () => new Date().toISOString().split('T')[0];

const ExpenseForm = ({ onAdded }) => {
  const { addExpense } = useExpenses();
  const [form, setForm] = useState({ amount: '', category: 'Food', date: todayStr(), note: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const created = addExpense(form);
    if (created) {
      setForm({ amount: '', category: 'Food', date: todayStr(), note: '' });
      onAdded?.();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card p-5 grid grid-cols-1 md:grid-cols-5 gap-3">
      <input
        type="number"
        step="0.01"
        min="0"
        required
        placeholder="Amount ($)"
        className="input-field"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
      />
      <select
        className="input-field"
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      >
        {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
      </select>
      <input
        type="date"
        required
        className="input-field"
        value={form.date}
        onChange={(e) => setForm({ ...form, date: e.target.value })}
      />
      <input
        placeholder="Note (optional)"
        className="input-field"
        value={form.note}
        onChange={(e) => setForm({ ...form, note: e.target.value })}
      />
      <button type="submit" className="btn-primary flex items-center justify-center gap-2">
        <FaPlus /> Add
      </button>
    </form>
  );
};

export default ExpenseForm;
