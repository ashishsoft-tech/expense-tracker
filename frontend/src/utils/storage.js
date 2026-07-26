// Centralized localStorage persistence layer for the Smart Expense Tracker.
// All expense data lives client-side — works fully offline, persists across sessions.

const STORAGE_KEY = 'expense_tracker_data_v1';

export const loadExpenses = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error('Failed to load expenses from localStorage:', err);
    return [];
  }
};

export const saveExpenses = (expenses) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    return true;
  } catch (err) {
    console.error('Failed to save expenses to localStorage:', err);
    return false;
  }
};

export const clearAllExpenses = () => {
  localStorage.removeItem(STORAGE_KEY);
};

export const CATEGORIES = ['Food', 'Travel', 'Bills', 'Shopping', 'Health', 'Entertainment', 'Others'];

export const CATEGORY_COLORS = {
  Food: '#10b981',
  Travel: '#3b82f6',
  Bills: '#f59e0b',
  Shopping: '#ec4899',
  Health: '#ef4444',
  Entertainment: '#8b5cf6',
  Others: '#6b7280',
};
