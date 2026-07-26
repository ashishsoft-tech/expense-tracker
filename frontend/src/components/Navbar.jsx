import { Link, useLocation } from 'react-router-dom';
import { FaWallet, FaChartPie, FaListUl } from 'react-icons/fa';

const Navbar = () => {
  const location = useLocation();

  const navLink = (path, label, icon) => (
    <Link
      to={path}
      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition ${
        location.pathname === path ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:bg-gray-100'
      }`}
    >
      {icon} {label}
    </Link>
  );

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center h-16">
        <Link to="/" className="flex items-center gap-2 text-gray-800 font-bold text-xl">
          <FaWallet className="text-primary-600" /> Smart Expense Tracker
        </Link>
        <div className="flex items-center gap-2">
          {navLink('/', 'Dashboard', <FaChartPie />)}
          {navLink('/expenses', 'All Expenses', <FaListUl />)}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
