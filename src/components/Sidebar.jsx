import { payroll, totals, revenue } from '../data/payroll'

export default function Sidebar({ filters, onFilterChange, alertCount, frotaAtiva, frotaTotal }) {
  return (
    <aside className="sidebar">
      <h4>Filtros avançados</h4>
      <select
        className="select"
        value={filters.periodo}
        onChange={(e) => onFilterChange('periodo', e.target.value)}
      >
        <option value="atual">Mês atual</option>
        <option value="anterior">Mês anterior</option>
        <option value="trimestre">Trimestre (acumulado)</option>
      </select>

      <select
        className="select"
        value={filters.setor}
        onChange={(e) => onFilterChange('setor', e.target.value)}
      >
        <option value="todos">Todos os setores</option>
        {payroll.map((r) => (
          <option key={r.setor} value={r.setor}>
            {r.setor}
          </option>
        ))}
      </select>

      <select
        className="select"
        value={filters.status}
        onChange={(e) => onFilterChange('status', e.target.value)}
      >
        <option value="todos">Todos os status (frota)</option>
        <option value="em_rota">Em rota</option>
        <option value="parado">Parado</option>
        <option value="alerta">Em alerta</option>
      </select>

      <h4>Indicadores</h4>
      <div className="kpi-mini"><span>Funcionários</span><b>{totals.func}</b></div>
      <div className="kpi-mini"><span>Margem Operac.</span><b>{revenue.margemOperacional.toFixed(1)}%</b></div>
      <div className="kpi-mini"><span>Margem Líquida</span><b>{revenue.margemLiquida.toFixed(1)}%</b></div>
      <div className="kpi-mini"><span>Frota ativa</span><b>{frotaAtiva}/{frotaTotal}</b></div>
      <div className="kpi-mini"><span>Alertas hoje</span><b>{alertCount}</b></div>

      <h4>Sessão</h4>
      <div className="kpi-mini"><span>Usuário</span><b>Central RJ</b></div>
      <div className="kpi-mini"><span>Status API</span><b style={{ color: 'var(--amber)' }}>Simulada</b></div>
    </aside>
  )
}
