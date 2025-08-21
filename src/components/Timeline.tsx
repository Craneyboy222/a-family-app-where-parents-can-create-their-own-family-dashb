import React from 'react';

interface TimelineEvent {
  date: string;
  title: string;
  description: string;
}

interface TimelineProps {
  events: TimelineEvent[];
}

const Timeline: React.FC<TimelineProps> = ({ events }) => {
  return (
    <div className="relative">
      <div className="border-l-2 border-gray-200 absolute h-full left-4 top-0"></div>
      <ul className="space-y-4">
        {events.map((event, index) => (
          <li key={index} className="flex items-center">
            <div className="flex-shrink-0 bg-blue-500 h-8 w-8 rounded-full inline-flex items-center justify-center text-white">
              {index + 1}
            </div>
            <div className="ml-4">
              <h4 className="text-lg font-semibold text-gray-900">{event.title}</h4>
              <p className="text-sm text-gray-500">{event.date}</p>
              <p className="mt-1 text-gray-700">{event.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Timeline;