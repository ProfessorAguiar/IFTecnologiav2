import { Bar } from 'react-chartjs-2'
import { getChartColors } from './chartSetup'
import { payroll } from '../../data/payroll'

export default function SectorChart({ theme }) {
  const c = getChartColors(theme)

  const data = {
    labels: payroll.map((r) => r.setor),
    datasets: [
      {
        label: 'Custo total (R$)',
        data: payroll.map((r) => r.custoTotal),
        backgroundColor: c.teal,
        borderRadius: 4,
      },
    ],
  }

  const options = {
    indexAxis: 'y',
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { color: c.grid }, ticks: { color: c.text } },
      y: { grid: { display: false }, ticks: { color: c.text } },
    },
  }

  return <Bar data={data} options={options} />
}
