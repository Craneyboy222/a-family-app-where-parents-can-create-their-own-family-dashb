import React, { useState } from 'react';

interface AccordionProps {
  title: string;
  content: React.ReactNode;
}

const Accordion: React.FC<AccordionProps> = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border rounded-lg mb-2">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left p-4 bg-gray-200"
        aria-expanded={isOpen}
        aria-controls="accordion-content"
      >
        {title}
      </button>
      {isOpen && (
        <div id="accordion-content" className="p-4">
          {content}
        </div>
      )}
    </div>
  );
};

export default Accordion;