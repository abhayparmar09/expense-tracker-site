
import React from 'react';
import { Search, Filter } from 'lucide-react'; 

const FilterSort = ({ searchTerm, onSearchChange, selectedCategory, onCategoryChange, onSortChange }) => {
  return (
    <div className="bg-white p-6 sm:p-8 rounded-[1.5rem] shadow-xl border border-gray-100 mb-6 flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
      
      {/* Search Input */}
      <div className="flex-1">
        <label htmlFor="search" className="block text-gray-700 font-semibold mb-1 flex items-center gap-2">
           <Search size={16} className="text-gray-500"/> Search Transaction
        </label>
        <input
          type="text"
          id="search"
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-purple-100 transition duration-150 shadow-sm"
          placeholder="Search by text..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {/* Category Filter */}
      <div className="flex-1">
        <label htmlFor="categoryFilter" className="block text-gray-700 font-semibold mb-1 flex items-center gap-2">
            <Filter size={16} className="text-gray-500"/> Filter by Category
        </label>
        <select
          id="categoryFilter"
          className="w-full px-4 py-3 border  border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-purple-100 transition duration-150 shadow-sm appearance-none bg-white"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="General">General</option>
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Salary">Salary</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Bills">Bills</option>
        </select>
      </div>

      {/* <div className="flex-1">
        <label htmlFor="sortOrder" className="block text-gray-700 font-semibold mb-1">
          Sort By
        </label>
        <select
          id="sortOrder"
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-purple-100 transition duration-150 shadow-sm appearance-none bg-white"
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="latest">Latest</option>
          <option value="oldest">Oldest</option>
          <option value="amount_high">Amount (High to Low)</option>
        </select>
      </div>
      */}

    </div>
  );
};

export default FilterSort;