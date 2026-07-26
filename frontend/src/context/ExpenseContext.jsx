import { createContext, useContext, useEffect, useState, useMemo } from 'react';
import { v4 as uuidv4 } from 'uuid';
import toast from 'react-hot-toast';
import { loadExpenses, saveExpenses } from '../utils/storage';

const ExpenseContext = createContext();

export const useExpenses = () => useContext(ExpenseContext);

export const ExpenseProvider = ({ children }) => {
  const [expenses, setExpenses] = useState([]);
  const [filters, setFilters] = useState({
    category: '',
    dateFrom: '',
    dateTo: '',
    minAmount: '',
    maxAmount: '',
    search: '',
    sortBy: 'recent', // 'recent' | 'highest'
  });

  // Load from localStorage on first mount (offline-first persistence)
  useEffect(() => {
    setExpenses(loadExpenses());
  }, []);

  // Persist to localStorage on every change
  useEffect(() => {
    saveExpenses(expenses);
  }, [expenses]);

  const addExpense = ({ amount, category, date, note }) => {
    const parsedAmount = parseFloat(amount);
    if (!parsedAmount || parsedAmount <= 0) {
      toast.error('Please enter a valid amount');
      return null;
    }
    const newExpense = {
      id: uuidv4(),
      amount: parsedAmount,
      category: category || 'Others',
      date: date || new Date().toISOString().split('T')[0],
      note: note?.trim() || '',
      createdAt: new Date().toISOString(),
    };
    setExpenses((prev) => [newExpense, ...prev]);
    toast.success('Expense added');
    return newExpense;
  };

  const updateExpense = (id, updates) => {
    setExpenses((prev) => prev.map((e) => (e.id === id ? { ...e, ...updates } : e)));
    toast.success('Expense updated');
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
    toast.success('Expense deleted');
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      dateFrom: '',
      dateTo: '',
      minAmount: '',
      maxAmount: '',
      search: '',
      sortBy: 'recent',
    });
  };

  // Apply all active filters + sorting to produce the visible list
  const filteredExpenses = useMemo(() => {
    let list = [...expenses];

    if (filters.category) list = list.filter((e) => e.category === filters.category);
    if (filters.dateFrom) list = list.filter((e) => e.date >= filters.dateFrom);
    if (filters.dateTo) list = list.filter((e) => e.date <= filters.dateTo);
    if (filters.minAmount) list = list.filter((e) => e.amount >= parseFloat(filters.minAmount));
    if (filters.maxAmount) list = list.filter((e) => e.amount <= parseFloat(filters.maxAmount));
    if (filters.search) {
      const s = filters.search.toLowerCase();
      list = list.filter(
        (e) => e.note.toLowerCase().includes(s) || e.category.toLowerCase().includes(s)
      );
    }

    if (filters.sortBy === 'highest') {
      list.sort((a, b) => b.amount - a.amount);
    } else {
      list.sort((a, b) => new Date(b.date) - new Date(a.date) || new Date(b.createdAt) - new Date(a.createdAt));
    }

    return list;
  }, [expenses, filters]);

  // Category-wise totals (based on filtered set, so charts/breakdowns respect active filters)
  const categoryTotals = useMemo(() => {
    const totals = {};
    filteredExpenses.forEach((e) => {
      totals[e.category] = (totals[e.category] || 0) + e.amount;
    });
    return totals;
  }, [filteredExpenses]);

  const totalSpent = useMemo(
    () => filteredExpenses.reduce((sum, e) => sum + e.amount, 0),
    [filteredExpenses]
  );

  const overallTotal = useMemo(() => expenses.reduce((sum, e) => sum + e.amount, 0), [expenses]);

  const value = {
    expenses,
    filteredExpenses,
    filters,
    setFilters,
    clearFilters,
    addExpense,
    updateExpense,
    deleteExpense,
    categoryTotals,
    totalSpent,
    overallTotal,
  };

  return <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>;
};
