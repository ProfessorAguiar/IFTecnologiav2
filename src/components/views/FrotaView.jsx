import KpiCard from '../KpiCard'
import FeedItem from '../FeedItem'
import FleetMap from '../map/FleetMap'
import { routes, statusLabel, statusBadgeClass } from '../../data/fleet'

export default function FrotaView({ fleet, incidents, notifications, statusFiltro, alertCount }) {
  const ativos = fleet.filter((t) => t.status === 'em_rota').length
  const parados = fleet.filter((t) => t.status === 'parado').length

  const visibleTrucks = fleet.filter((t) => statusFiltro === 'todos' || t.status === statusFiltro)

  return (
    <section className="view active">
      <div className="kpi-row">
        <KpiCard label="Veículos cadastrados" value={fleet.length} sub="frota total" />
        <KpiCard label="Em rota" value={ativos} sub="no momento" subClass="up" />
        <KpiCard label="Parados" value={parados} sub="aguardando" />
        <KpiCard
          label="Em alerta"
          value={alertCount}
          sub="requer atenção"
          subClass={alertCount > 0 ? 'down' : ''}
        />
        <KpiCard label="Tempo médio de rota" value="38 min" sub="simulado" />
      </div>

      <div className="fleet-layout">
        <div>
          <FleetMap fleet={fleet} incidents={incidents} />
          <div className="truck-list">
            {visibleTrucks.map((t) => {
              const [origem, restante] = routes[t.route].nome.split('→')
              const destino = restante ? restante.split('(')[0].trim() : ''
              return (
                <div className="truck-row" key={t.id}>
                  <span className="plate">{t.id} · {t.placa}</span>
                  <span>{origem.trim()} → {destino}</span>
                  <span className={`badge ${statusBadgeClass(t.status)}`}>{statusLabel(t.status)}</span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="panel" style={{ margin: 0 }}>
          <div className="panel-head">
            <h3>Central de notificações</h3>
            <span className="note">push simulado</span>
          </div>
          <div className="feed">
            {notifications.length === 0 && (
              <p style={{ color: 'var(--text-faint)', fontSize: 12.5 }}>
                Nenhum evento registrado ainda.
              </p>
            )}
            {notifications.map((n) => (
              <FeedItem key={n.id} notification={n} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
