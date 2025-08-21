import React from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/solid';
import { usePagination, DOTS } from '../hooks/usePagination';
import PropTypes from 'prop-types';

interface PaginationProps {
  totalRecords: number;
  pageSize: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ totalRecords, pageSize, currentPage, onPageChange }) => {
  const paginationRange = usePagination({ totalRecords, pageSize, currentPage });

  if (currentPage === 0 || paginationRange.length < 2) {
    return null;
  }

  const onNext = () => {
    onPageChange(currentPage + 1);
  };

  const onPrevious = () => {
    onPageChange(currentPage - 1);
  };

  return (
    <nav aria-label="Pagination Navigation" className="flex justify-between items-center">
      <button
        onClick={onPrevious}
        disabled={currentPage === 1}
        className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
      >
        <ChevronLeftIcon className="h-5 w-5" />
      </button>
      <ul className="flex items-center space-x-2">
        {paginationRange.map((pageNumber, index) => {
          if (pageNumber === DOTS) {
            return <li key={index} className="text-gray-500">&#8230;</li>;
          }

          return (
            <li key={index}>
              <button
                className={`px-4 py-2 text-sm font-medium border border-gray-300 rounded-md ${
                  pageNumber === currentPage ? 'bg-blue-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
                onClick={() => onPageChange(pageNumber)}
              >
                {pageNumber}
              </button>
            </li>
          );
        })}
      </ul>
      <button
        onClick={onNext}
        disabled={currentPage === Math.ceil(totalRecords / pageSize)}
        className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
      >
        <ChevronRightIcon className="h-5 w-5" />
      </button>
    </nav>
  );
};

Pagination.propTypes = {
  totalRecords: PropTypes.number.isRequired,
  pageSize: PropTypes.number.isRequired,
  currentPage: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
};

export default Pagination;