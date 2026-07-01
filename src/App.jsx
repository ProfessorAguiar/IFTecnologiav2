import { useState } from 'react'
import TopBar from './components/TopBar'
import Sidebar from './components/Sidebar'
import ToastStack from './components/Toast'
import OverviewView from './components/views/OverviewView'
import FinanceiroView from './components/views/FinanceiroView'
import FrotaView from './components/views/FrotaView'
import { useTheme } from './hooks/useTheme'
import { useFleetSimulation } from './hooks/useFleetSimulation'
import { payroll, totals, periodoFactor } from './data/payroll'
import { exportCsv, exportPdf } from './utils/exporters'

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const [activeView, setActiveView] = useState('overview')
  const [filters, setFilters] = useState({ periodo: 'atual', setor: 'todos', status: 'todos' })
  const { fleet, notifications, incidents, alertCount } = useFleetSimulation()

  const handleFilterChange = (key, value) => setFilters((f) => ({ ...f, [key]: value }))
  const periodoFactorValue = periodoFactor[filters.periodo]
  const frotaAtiva = fleet.filter((t) => t.status === 'em_rota').length

  return (
    <>
      <ToastStack notifications={notifications} />

      <TopBar
        activeView={activeView}
        onChangeView={setActiveView}
        theme={theme}
        onToggleTheme={toggleTheme}
        onExportCsv={() => exportCsv(payroll, totals)}
        onExportPdf={() => exportPdf(payroll, totals)}
      />

      <div className="layout">
        <Sidebar
          filters={filters}
          onFilterChange={handleFilterChange}
          alertCount={alertCount}
          frotaAtiva={frotaAtiva}
          frotaTotal={fleet.length}
        />

        <main className="main">
          {activeView === 'overview' && (
            <OverviewView
              theme={theme}
              periodoFactorValue={periodoFactorValue}
              notifications={notifications}
              alertCount={alertCount}
            />
          )}

          {activeView === 'financeiro' && (
            <FinanceiroView
              theme={theme}
              setorFiltro={filters.setor}
              periodoFactorValue={periodoFactorValue}
            />
          )}

          {activeView === 'frota' && (
            <FrotaView
              fleet={fleet}
              incidents={incidents}
              notifications={notifications}
              statusFiltro={filters.status}
              alertCount={alertCount}
            />
          )}
        </main>
      </div>
    </>
  )
}
