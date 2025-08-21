import React from 'react';
import { NavLink } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav className="bg-gray-200 p-4">
      <ul className="flex space-x-4">
        <li><NavLink to="/dashboard" activeClassName="text-blue-600">Dashboard</NavLink></li>
        <li><NavLink to="/schedule" activeClassName="text-blue-600">Dinner Schedule</NavLink></li>
        <li><NavLink to="/chores" activeClassName="text-blue-600">Chores</NavLink></li>
      </ul>
    </nav>
  );
};

export default Navigation;