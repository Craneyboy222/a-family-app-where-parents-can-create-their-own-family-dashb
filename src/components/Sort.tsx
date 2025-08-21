import React from 'react';

interface SortProps {
  options: string[];
  selected: string;
  onSortChange: (selected: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, selected, onSortChange }) => {
  return (
    <select
      value={selected}
      onChange={(e) => onSortChange(e.target.value)}
      className="border rounded-lg p-2"
      aria-label="Sort options"
    >
      {options.map(option => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
};

export default Sort;