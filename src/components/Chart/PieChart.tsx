import React from 'react';
import { Pie } from 'react-chartjs-2';
import 'chart.js/auto';
import { useSelector } from 'react-redux';
import { AppState } from '../../store';
import { ChartData, ChartOptions } from 'chart.js';

interface PieChartProps {
  data: ChartData<'pie', number[], string>;
  options?: ChartOptions<'pie'>;
  ariaLabel: string;
}

const PieChart: React.FC<PieChartProps> = ({ data, options, ariaLabel }) => {
  const loading = useSelector((state: AppState) => state.loading);
  const error = useSelector((state: AppState) => state.error);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error loading data</div>;

  return (
    <div role="img" aria-label={ariaLabel} className="p-4">
      <Pie data={data} options={options} />
    </div>
  );
};

export default PieChart;
