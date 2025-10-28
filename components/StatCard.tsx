
import React from 'react';

interface StatCardProps {
  title: string;
  value: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value }) => {
  return (
    <div className="bg-surface p-6 rounded-xl shadow-lg border border-gray-200">
      <p className="text-sm font-medium text-text-secondary">{title}</p>
      <p className="mt-1 text-3xl font-semibold text-text-primary">{value}</p>
    </div>
  );
};

export default StatCard;
