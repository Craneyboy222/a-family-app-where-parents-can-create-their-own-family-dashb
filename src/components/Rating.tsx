import React, { useState } from 'react';

interface RatingProps {
  maxRating: number;
  onRatingChange: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ maxRating, onRatingChange }) => {
  const [rating, setRating] = useState(0);

  const handleClick = (rate: number) => {
    setRating(rate);
    onRatingChange(rate);
  };

  return (
    <div className="flex space-x-1">
      {[...Array(maxRating)].map((_, i) => (
        <button
          key={i}
          onClick={() => handleClick(i + 1)}
          className={`w-8 h-8 ${rating > i ? 'bg-yellow-500' : 'bg-gray-300'} rounded-full`}
          aria-label={`Rate ${i + 1} out of ${maxRating}`}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
};

export default Rating;