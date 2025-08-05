import React from "react";

const CategoryFilter = ({ categories, activeCategory, onCategoryChange }) => {
  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            activeCategory === category
              ? 'text-white shadow-md'
              : 'bg-white text-gray-600 hover:bg-gray-50'
          }`}
          style={activeCategory === category ? { backgroundColor: '#db4b25' } : {}}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter