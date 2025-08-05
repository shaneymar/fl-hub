import React from "react";

const StatsCard = () => {
  const stats = [
    { label: 'Articles Read', value: '24' },
    { label: 'Bookmarks', value: '12' },
    { label: 'Following', value: '8' }
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <h3 className="text-lg font-bold mb-4" style={{ color: '#2e3346' }}>Your Activity</h3>
      <div className="space-y-4">
        {stats.map((stat, index) => (
          <div key={index} className="flex items-center justify-between">
            <span className="text-sm text-gray-600">{stat.label}</span>
            <span className="font-bold" style={{ color: '#2e3346' }}>{stat.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsCard;