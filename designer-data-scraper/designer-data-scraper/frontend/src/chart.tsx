import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';
import { Stats } from './types';

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function StatsChart({ stats }: { stats: Stats }) {
  return (
    <Bar
      data={{
        labels: ['Results', 'Avg Engagement', 'Trend Score'],
        datasets: [{ label: 'Stats', data: [stats.total, stats.avgEngagement, stats.trendScore], backgroundColor: '#764ba2' }]
      }}
      options={{ responsive: true }}
    />
  );
}
