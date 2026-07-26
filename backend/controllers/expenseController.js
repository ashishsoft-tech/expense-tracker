const asyncHandler = require('express-async-handler');
const { v4: uuidv4 } = require('uuid');
const { readExpenses, writeExpenses } = require('../models/expenseStore');

// @desc Get all expenses (optionally filter by category/date/amount/search)
// @route GET /api/expenses
const getExpenses = asyncHandler(async (req, res) => {
  const { category, dateFrom, dateTo, minAmount, maxAmount, search, sortBy } = req.query;
  let expenses = readExpenses();

  if (category) expenses = expenses.filter((e) => e.category === category);
  if (dateFrom) expenses = expenses.filter((e) => e.date >= dateFrom);
  if (dateTo) expenses = expenses.filter((e) => e.date <= dateTo);
  if (minAmount) expenses = expenses.filter((e) => e.amount >= parseFloat(minAmount));
  if (maxAmount) expenses = expenses.filter((e) => e.amount <= parseFloat(maxAmount));
  if (search) {
    const s = search.toLowerCase();
    expenses = expenses.filter(
      (e) => e.note?.toLowerCase().includes(s) || e.category.toLowerCase().includes(s)
    );
  }

  if (sortBy === 'highest') {
    expenses.sort((a, b) => b.amount - a.amount);
  } else {
    expenses.sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  res.json({ success: true, expenses });
});

// @desc Get category-wise totals
// @route GET /api/expenses/summary
const getSummary = asyncHandler(async (req, res) => {
  const expenses = readExpenses();
  const categoryTotals = {};
  let totalSpent = 0;
  expenses.forEach((e) => {
    categoryTotals[e.category] = (categoryTotals[e.category] || 0) + e.amount;
    totalSpent += e.amount;
  });
  res.json({ success: true, categoryTotals, totalSpent, count: expenses.length });
});

// @desc Create expense
// @route POST /api/expenses
const createExpense = asyncHandler(async (req, res) => {
  const { amount, category, date, note } = req.body;
  const parsedAmount = parseFloat(amount);
  if (!parsedAmount || parsedAmount <= 0) {
    res.status(400);
    throw new Error('A valid amount is required');
  }

  const expenses = readExpenses();
  const newExpense = {
    id: uuidv4(),
    amount: parsedAmount,
    category: category || 'Others',
    date: date || new Date().toISOString().split('T')[0],
    note: note?.trim() || '',
    createdAt: new Date().toISOString(),
  };
  expenses.unshift(newExpense);
  writeExpenses(expenses);
  res.status(201).json({ success: true, expense: newExpense });
});

// @desc Update expense
// @route PUT /api/expenses/:id
const updateExpense = asyncHandler(async (req, res) => {
  const expenses = readExpenses();
  const idx = expenses.findIndex((e) => e.id === req.params.id);
  if (idx === -1) {
    res.status(404);
    throw new Error('Expense not found');
  }
  expenses[idx] = { ...expenses[idx], ...req.body };
  writeExpenses(expenses);
  res.json({ success: true, expense: expenses[idx] });
});

// @desc Delete expense
// @route DELETE /api/expenses/:id
const deleteExpense = asyncHandler(async (req, res) => {
  let expenses = readExpenses();
  const exists = expenses.some((e) => e.id === req.params.id);
  if (!exists) {
    res.status(404);
    throw new Error('Expense not found');
  }
  expenses = expenses.filter((e) => e.id !== req.params.id);
  writeExpenses(expenses);
  res.json({ success: true, message: 'Expense deleted' });
});

// @desc Bulk sync — replace entire expense set (used for localStorage -> server sync)
// @route POST /api/expenses/sync
const syncExpenses = asyncHandler(async (req, res) => {
  const { expenses } = req.body;
  if (!Array.isArray(expenses)) {
    res.status(400);
    throw new Error('expenses must be an array');
  }
  writeExpenses(expenses);
  res.json({ success: true, message: 'Expenses synced', count: expenses.length });
});

module.exports = { getExpenses, getSummary, createExpense, updateExpense, deleteExpense, syncExpenses };
