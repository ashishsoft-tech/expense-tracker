const EmptyState = ({ icon, title, subtitle }) => (
  <div className="text-center py-16 text-gray-400">
    <div className="text-5xl flex justify-center mb-4">{icon}</div>
    <p className="font-medium text-gray-600">{title}</p>
    {subtitle && <p className="text-sm mt-1">{subtitle}</p>}
  </div>
);

export default EmptyState;
