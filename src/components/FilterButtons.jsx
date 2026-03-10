import React from 'react';
import { motion } from 'framer-motion';

const FilterButtons = ({ activeFilter, onFilterChange }) => {
  const filters = [
    { key: 'all', label: 'All', color: 'bg-gray-100 text-gray-800' },
    { key: 'Action', label: 'Action', color: 'bg-red-100 text-red-800' },
    { key: 'Meeting', label: 'Meeting', color: 'bg-blue-100 text-blue-800' },
    { key: 'Resource', label: 'Resource', color: 'bg-green-100 text-green-800' }
  ];

  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {filters.map((filter) => (
        <motion.button
          key={filter.key}
          onClick={() => onFilterChange(filter.key)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            activeFilter === filter.key
              ? `${filter.color} ring-2 ring-offset-2 ring-blue-500`
              : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          layout
        >
          {filter.label}
        </motion.button>
      ))}
    </div>
  );
};

export default FilterButtons;
