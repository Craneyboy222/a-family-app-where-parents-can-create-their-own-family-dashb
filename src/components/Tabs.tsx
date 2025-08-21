import React, { useState } from 'react';
import PropTypes from 'prop-types';

interface TabsProps {
  tabs: { label: string; content: React.ReactNode }[];
}

const Tabs: React.FC<TabsProps> = ({ tabs }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div>
      <ul className="flex border-b">
        {tabs.map((tab, index) => (
          <li key={index} className="mr-1">
            <button
              className={`inline-block py-2 px-4 text-sm font-semibold ${
                index === activeTab ? 'text-blue-500 border-b-2 border-blue-500' : 'text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setActiveTab(index)}
              aria-selected={index === activeTab}
              role="tab"
            >
              {tab.label}
            </button>
          </li>
        ))}
      </ul>
      <div className="pt-4">
        {tabs[activeTab].content}
      </div>
    </div>
  );
};

Tabs.propTypes = {
  tabs: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      content: PropTypes.node.isRequired,
    })
  ).isRequired,
};

export default Tabs;