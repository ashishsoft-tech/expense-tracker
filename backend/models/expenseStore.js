// Simple JSON-file-based data store standing in for a database.
// This backend is OPTIONAL — the React frontend is fully functional offline
// using localStorage and does not require this service to run.
// Provided as a structural parity / future cloud-sync extension point.

const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', 'data', 'expenses.json');

const ensureDataFile = () => {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, JSON.stringify([]));
};

const readExpenses = () => {
  ensureDataFile();
  const raw = fs.readFileSync(DATA_FILE, 'utf-8');
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
};

const writeExpenses = (expenses) => {
  ensureDataFile();
  fs.writeFileSync(DATA_FILE, JSON.stringify(expenses, null, 2));
};

module.exports = { readExpenses, writeExpenses };
