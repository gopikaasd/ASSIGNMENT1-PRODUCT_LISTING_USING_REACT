import React from 'react'

const FilterBar = ({ selectedCategory, onCategoryChange, sortBy, onSortChange, categories }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-8 sticky top-4">
      {/* Header */}
      <div className="border-b border-gray-200 p-4">
        <h2 className="text-xl font-bold text-gray-900 text-left">Filters</h2>
      </div>
      {/* Category Filter Section */}
      <div className="mb-6 mt-6">
        <h3 className="text-base font-semibold mb-5 text-gray-800 text-left">Categories</h3>
        <div className="space-y-2">
          <button
            onClick={() => onCategoryChange('All')}
            className={`w-full text-left px-4 py-2 rounded-lg transition ${selectedCategory === 'All'
                ? 'bg-blue-100 text-blue-700 font-medium'
                : 'hover:bg-gray-100 text-gray-700'
              }`}>
            All Products
          </button>
          {categories.map(category => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`w-full text-left px-4 py-2 rounded-lg transition ${selectedCategory === category
                  ? 'bg-blue-100 text-blue-700 font-medium'
                  : 'hover:bg-gray-100 text-gray-700'
                }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Sort Options Section */}
      <div className='mb-28'>
        <h3 className="text-base font-semibold  text-gray-800 text-left">Sort By</h3>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg mt-4"
        >
          <option value="default">Default</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Rating</option>
        </select>
      </div>
    </div>
  );
};

export default FilterBar;
