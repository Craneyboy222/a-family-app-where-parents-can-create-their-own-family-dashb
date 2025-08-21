import React from 'react';

interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  size?: 'small' | 'medium' | 'large';
}

const Divider: React.FC<DividerProps> = ({ orientation = 'horizontal', size = 'medium' }) => {
  const sizeStyles = {
    small: 'w-1 h-1',
    medium: 'w-full h-px',
    large: 'w-full h-2',
  };

  return (
    <div
      className={`bg-gray-300 ${orientation === 'vertical' ? 'h-full' : sizeStyles[size]}`}
      role="separator"
    ></div>
  );
};

export default Divider;