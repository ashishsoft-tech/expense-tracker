import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="text-center py-32">
    <h1 className="text-5xl font-bold text-primary-600 mb-4">404</h1>
    <p className="text-gray-500 mb-6">Page not found.</p>
    <Link to="/" className="btn-primary">Go to Dashboard</Link>
  </div>
);

export default NotFound;
