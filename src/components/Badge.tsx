import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

interface BadgeProps {
  text: string;
  variant?: 'default' | 'success' | 'warning' | 'error';
}

const Badge: React.FC<BadgeProps> = ({ text, variant = 'default' }) => {
  const badgeClass = classNames('inline-flex items-center px-3 py-0.5 rounded-full text-sm font-medium', {
    'bg-gray-100 text-gray-800': variant === 'default',
    'bg-green-100 text-green-800': variant === 'success',
    'bg-yellow-100 text-yellow-800': variant === 'warning',
    'bg-red-100 text-red-800': variant === 'error',
  });

  return <span className={badgeClass}>{text}</span>;
};

Badge.propTypes = {
  text: PropTypes.string.isRequired,
  variant: PropTypes.oneOf(['default', 'success', 'warning', 'error']),
};

export default Badge;