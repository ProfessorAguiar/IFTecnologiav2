import { Line } from 'react-chartjs-2'
import { getChartColors } from './chartSetup'
import { monthlySeries } from '../../data/payroll'

export default function RevenueChart({ theme }) {
  const c = getChartColors(theme)

  const data = {
    labels: monthlySeries.labels,
    datasets: [
      {
        label: 'Receita',
        data: monthlySeries.receita,
        borderColor: c.teal,
        backgroundColor: c.teal + '33',
        tension: 0.35,
        fill: true,
      },
      {
        label: 'Custos totais',
        data: monthlySeries.custos,
        borderColor: c.red,
        backgroundColor: 'transparent',
        tension: 0.35,
        borderDash: [5, 4],
      },
    ],
  }

  const options = {
    responsive: true,
    plugins: { legend: { labels: { boxWidth: 10, color: c.text } } },
    scales: {
      x: { grid: { color: c.grid }, ticks: { color: c.text } },
      y: { grid: { color: c.grid }, ticks: { color: c.text } },
    },
  }

  return <Line data={data} options={options} />
}
