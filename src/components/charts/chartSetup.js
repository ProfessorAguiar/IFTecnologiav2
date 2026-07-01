import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler
)

export function getChartColors(theme) {
  const dark = theme === 'dark'
  return {
    text: dark ? '#9aa3ad' : '#5a6168',
    grid: dark ? '#2c323d' : '#dfe3df',
    teal: dark ? '#00c2a8' : '#00897e',
    amber: dark ? '#ffb020' : '#b8730a',
    red: dark ? '#ff5a5f' : '#c93b40',
    blue: dark ? '#4d9fff' : '#2f6fd6',
  }
}
