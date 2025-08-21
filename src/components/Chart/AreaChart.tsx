import React from 'react';
import { Line } from 'react-chartjs-2';
import 'chart.js/auto';
import { useSelector } from 'react-redux';
import { AppState } from '../../store';
import { ChartData, ChartOptions } from 'chart.js';

interface AreaChartProps {
  data: ChartData<'line', number[], string>;
  options?: ChartOptions<'line'>;
  ariaLabel: string;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, options, ariaLabel }) => {
  const loading = useSelector((state: AppState) => state.loading);
  const error = useSelector((state: AppState) => state.error);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error loading data</div>;

  return (
    <div role="img" aria-label={ariaLabel} className="p-4">
      <Line data={data} options={options} />
    </div>
  );
};

export default AreaChart;
