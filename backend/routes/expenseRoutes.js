const express = require('express');
const router = express.Router();
const {
  getExpenses, getSummary, createExpense, updateExpense, deleteExpense, syncExpenses,
} = require('../controllers/expenseController');

router.get('/', getExpenses);
router.get('/summary', getSummary);
router.post('/', createExpense);
router.post('/sync', syncExpenses);
router.put('/:id', updateExpense);
router.delete('/:id', deleteExpense);

module.exports = router;
