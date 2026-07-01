import { Doughnut } from 'react-chartjs-2'
import { getChartColors } from './chartSetup'
import { totals, revenue } from '../../data/payroll'

export default function CompositionChart({ theme }) {
  const c = getChartColors(theme)

  const data = {
    labels: ['Pessoal', 'Manutenção', 'Seguros', 'Sistemas', 'Impostos/Reservas'],
    datasets: [
      {
        data: [
          totals.custoTotal,
          revenue.manutencao,
          revenue.seguros,
          revenue.sistemas,
          revenue.impostosReservas,
        ],
        backgroundColor: [c.teal, c.amber, c.blue, c.red, '#8a7bff'],
        borderWidth: 0,
      },
    ],
  }

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 11 }, color: c.text } },
    },
  }

  return <Doughnut data={data} options={options} />
}
