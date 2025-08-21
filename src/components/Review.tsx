import React from 'react';

interface ReviewProps {
  user: string;
  rating: number;
  comment: string;
}

const Review: React.FC<ReviewProps> = ({ user, rating, comment }) => {
  return (
    <div className="border rounded-lg p-4">
      <h3 className="text-lg font-semibold">{user}</h3>
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`h-5 w-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.964a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.391 2.455a1 1 0 00-.364 1.118l1.286 3.964c.3.921-.755 1.688-1.54 1.118L10 13.347l-3.392 2.455c-.785.57-1.84-.197-1.54-1.118l1.286-3.964a1 1 0 00-.364-1.118L2.6 9.391c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 00.95-.69l1.286-3.964z" />
          </svg>
        ))}
      </div>
      <p className="mt-2 text-sm">{comment}</p>
    </div>
  );
};

export default Review;