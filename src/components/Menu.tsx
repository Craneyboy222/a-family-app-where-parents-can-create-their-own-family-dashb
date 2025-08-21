import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

interface MenuItem {
  label: string;
  path: string;
}

interface MenuProps {
  items: MenuItem[];
}

const Menu: React.FC<MenuProps> = ({ items }) => {
  return (
    <nav aria-label="Main Navigation" className="bg-gray-800">
      <ul className="flex space-x-4 p-4">
        {items.map((item, index) => (
          <li key={index}>
            <Link
              to={item.path}
              className="text-white hover:bg-gray-700 px-3 py-2 rounded-md text-sm font-medium"
              aria-current="page"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

Menu.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      path: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default Menu;