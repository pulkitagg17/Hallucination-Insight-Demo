'use client';

import { useEffect, useRef } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface ScoreVisualizationProps {
  kss: number;
  confidenceDegradation: number;
  semanticCoherence: number;
  finalConfidence: number;
  classification: 'fabricated' | 'misaligned' | 'aligned';
}

export function ScoreVisualization({
  kss,
  confidenceDegradation,
  semanticCoherence,
  finalConfidence,
  classification,
}: ScoreVisualizationProps) {
  const chartRef = useRef(null);

  const getColor = () => {
    switch (classification) {
      case 'fabricated':
        return 'rgba(239, 68, 68, 0.8)';
      case 'misaligned':
        return 'rgba(251, 191, 36, 0.8)';
      case 'aligned':
        return 'rgba(34, 197, 94, 0.8)';
    }
  };

  const data = {
    labels: ['KSS', 'Confidence Degradation', 'Semantic Coherence', 'Final Confidence'],
    datasets: [
      {
        label: 'Score',
        data: [kss, confidenceDegradation, semanticCoherence, finalConfidence],
        backgroundColor: getColor(),
        borderColor: getColor().replace('0.8', '1'),
        borderWidth: 1,
      },
    ],
  };

  const options = {
    indexAxis: 'y' as const,
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function (context: any) {
            return `${context.parsed.x.toFixed(3)}`;
          },
        },
      },
    },
    scales: {
      x: {
        beginAtZero: true,
        max: 1,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
      },
      y: {
        grid: {
          display: false,
        },
      },
    },
    animation: {
      duration: 1000,
      easing: 'easeInOutQuart' as const,
    },
  };

  return (
    <div className="h-64">
      <Bar ref={chartRef} data={data} options={options} />
    </div>
  );
}
