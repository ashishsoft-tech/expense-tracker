import { FaTimes } from 'react-icons/fa';
import { useExpenses } from '../context/ExpenseContext';
import { CATEGORIES } from '../utils/storage';

const FilterBar = () => {
  const { filters, setFilters, clearFilters } = useExpenses();

  const update = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));

  return (
    <div className="card p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
        <input
          placeholder="Search note/category..."
          className="input-field md:col-span-2"
          value={filters.search}
          onChange={(e) => update('search', e.target.value)}
        />
        <select className="input-field" value={filters.category} onChange={(e) => update('category', e.target.value)}>
          <option value="">All Categories</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <input type="date" className="input-field" value={filters.dateFrom} onChange={(e) => update('dateFrom', e.target.value)} placeholder="From" />
        <input type="date" className="input-field" value={filters.dateTo} onChange={(e) => update('dateTo', e.target.value)} placeholder="To" />
        <select className="input-field" value={filters.sortBy} onChange={(e) => update('sortBy', e.target.value)}>
          <option value="recent">Most Recent</option>
          <option value="highest">Highest Amount</option>
        </select>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-6 gap-3 mt-3">
        <input
          type="number"
          placeholder="Min Amount ($)"
          className="input-field"
          value={filters.minAmount}
          onChange={(e) => update('minAmount', e.target.value)}
        />
        <input
          type="number"
          placeholder="Max Amount ($)"
          className="input-field"
          value={filters.maxAmount}
          onChange={(e) => update('maxAmount', e.target.value)}
        />
        <button onClick={clearFilters} className="btn-secondary flex items-center justify-center gap-2 md:col-span-1">
          <FaTimes /> Clear Filters
        </button>
      </div>
    </div>
  );
};

export default FilterBar;
