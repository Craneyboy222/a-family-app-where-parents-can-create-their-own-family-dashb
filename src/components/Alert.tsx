import React from 'react';
import { ExclamationCircleIcon } from '@heroicons/react/outline';

interface AlertProps {
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  onClose: () => void;
}

const Alert: React.FC<AlertProps> = ({ message, type, onClose }) => {
  const baseStyles = 'p-4 rounded-md flex items-center';
  const typeStyles = {
    success: 'bg-green-100 text-green-800',
    error: 'bg-red-100 text-red-800',
    info: 'bg-blue-100 text-blue-800',
    warning: 'bg-yellow-100 text-yellow-800',
  };

  return (
    <div className={`${baseStyles} ${typeStyles[type]}`} role="alert">
      <ExclamationCircleIcon className="w-5 h-5 mr-2" aria-hidden="true" />
      <span className="sr-only">{type}</span>
      <span>{message}</span>
      <button onClick={onClose} className="ml-auto text-sm">Close</button>
    </div>
  );
};

export default Alert;