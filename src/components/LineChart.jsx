import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const LineChart = ({ coinHistory, currentPrice, coinName }) => {
  const coinPrice = [];
  const coinTimestamp = [];

  const historyLength = coinHistory?.data?.history?.length;
  if (historyLength) {
    for (let i = historyLength - 1; i >= 0; i--) {
      coinPrice.push(coinHistory.data.history[i].price);
      coinTimestamp.push(new Date(coinHistory.data.history[i].timestamp * 1000).toLocaleDateString());
    }
  }

  const data = {
    labels: coinTimestamp,
    datasets: [
      {
        label: 'Price In USD',
        data: coinPrice,
        fill: true,
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 300);
          gradient.addColorStop(0, 'rgba(0, 242, 234, 0.3)');
          gradient.addColorStop(1, 'rgba(112, 0, 255, 0.05)');
          return gradient;
        },
        borderColor: '#00f2ea',
        borderWidth: 2,
        pointRadius: 0,
        pointHoverRadius: 6,
        pointHoverBackgroundColor: '#00f2ea',
        pointHoverBorderColor: '#fff',
        pointHoverBorderWidth: 2,
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(10, 10, 10, 0.9)',
        titleColor: '#00f2ea',
        bodyColor: '#e2e8f0',
        borderColor: 'rgba(0, 242, 234, 0.3)',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 12,
        displayColors: false,
        callbacks: {
          label: (ctx) => `Price: $${Number(ctx.raw).toLocaleString()}`,
        },
      },
    },
    scales: {
      x: {
        ticks: { color: '#6b7280', maxTicksLimit: 8, font: { size: 11 } },
        grid: { color: 'rgba(255,255,255,0.02)' },
        border: { display: false },
      },
      y: {
        ticks: { color: '#6b7280', font: { size: 11 }, callback: (val) => '$' + millifyNum(val) },
        grid: { color: 'rgba(255,255,255,0.02)' },
        border: { display: false },
      },
    },
  };

  return (
    <div className="glass-card p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5 gap-3">
        <h2 className="text-base sm:text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
          {coinName} Price Chart
        </h2>
        <div className="flex gap-4 sm:gap-6 text-sm font-semibold">
          <span>
            Change:{' '}
            <span style={{ color: coinHistory?.data?.change > 0 ? 'var(--green)' : 'var(--red)' }}>
              {coinHistory?.data?.change}%
            </span>
          </span>
          <span style={{ color: 'var(--text-secondary)' }}>
            Price: <span style={{ color: 'var(--accent-light)' }}>${currentPrice}</span>
          </span>
        </div>
      </div>
      <Line data={data} options={options} />
    </div>
  );
};

function millifyNum(num) {
  if (num >= 1e9) return (num / 1e9).toFixed(1) + 'B';
  if (num >= 1e6) return (num / 1e6).toFixed(1) + 'M';
  if (num >= 1e3) return (num / 1e3).toFixed(1) + 'K';
  return num.toFixed(2);
}

export default LineChart;