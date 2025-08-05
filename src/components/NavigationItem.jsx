import React from 'react'
import { Link, useNavigate } from 'react-router-dom';

const NavigationItem = ({ item, isActive, onClick }) => {
  const navigate = useNavigate();
  const Icon = item.icon;
  
  const handleClick = () => {
    onClick(item.name);
    navigate(item.href);
  };

  return (
    <button
      onClick={handleClick}
      className={`w-full flex items-center px-4 py-3 text-left rounded-lg font-medium transition-all ${
        isActive
          ? 'text-white shadow-md'
          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
      }`}
      style={isActive ? { backgroundColor: '#db4b25' } : {}}
    >
      <Icon className="w-5 h-5 mr-3" />
      {item.name}
    </button>
  );
};

export default NavigationItem