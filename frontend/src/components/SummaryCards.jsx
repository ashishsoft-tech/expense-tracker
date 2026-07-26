import { FaDollarSign, FaListAlt, FaCalendarDay } from 'react-icons/fa';

const SummaryCards = ({ totalSpent, count, topCategory }) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
    <div className="card p-5 flex items-center gap-4">
      <div className="text-2xl text-primary-600 bg-primary-50 p-3 rounded-lg"><FaDollarSign /></div>
      <div>
        <p className="text-sm text-gray-500">Total Spent</p>
        <p className="text-xl font-bold text-gray-800">${totalSpent.toFixed(2)}</p>
      </div>
    </div>
    <div className="card p-5 flex items-center gap-4">
      <div className="text-2xl text-blue-600 bg-blue-50 p-3 rounded-lg"><FaListAlt /></div>
      <div>
        <p className="text-sm text-gray-500">Total Entries</p>
        <p className="text-xl font-bold text-gray-800">{count}</p>
      </div>
    </div>
    <div className="card p-5 flex items-center gap-4">
      <div className="text-2xl text-yellow-600 bg-yellow-50 p-3 rounded-lg"><FaCalendarDay /></div>
      <div>
        <p className="text-sm text-gray-500">Top Category</p>
        <p className="text-xl font-bold text-gray-800">{topCategory || '—'}</p>
      </div>
    </div>
  </div>
);

export default SummaryCards;
