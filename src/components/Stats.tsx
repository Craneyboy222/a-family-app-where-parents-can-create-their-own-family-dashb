import React from 'react';
import Metric from './Metric';

interface StatsProps {
  data: {
    label: string;
    value: number;
  }[];
}

const Stats: React.FC<StatsProps> = ({ data }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {data.map((item, index) => (
        <Metric key={index} label={item.label} value={item.value} />
      ))}
    </div>
  );
};

export default Stats;