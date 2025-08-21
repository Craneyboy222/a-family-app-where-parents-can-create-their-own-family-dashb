import React from 'react';

interface FilterProps {
  options: string[];
  selected: string;
  onFilterChange: (selected: string) => void;
}

const Filter: React.FC<FilterProps> = ({ options, selected, onFilterChange }) => {
  return (
    <div className="flex space-x-4">
      {options.map(option => (
        <button
          key={option}
          onClick={() => onFilterChange(option)}
          className={`px-4 py-2 rounded ${
            selected === option ? 'bg-blue-500 text-white' : 'bg-gray-200'
          }`}
          aria-label={`Filter by ${option}`}
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export default Filter;