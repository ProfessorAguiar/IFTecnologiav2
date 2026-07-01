import KpiCard from '../KpiCard'
import FeedItem from '../FeedItem'
import RevenueChart from '../charts/RevenueChart'
import CompositionChart from '../charts/CompositionChart'
import { totals, revenue } from '../../data/payroll'
import { fmt0 } from '../../utils/format'

export default function OverviewView({ theme, periodoFactorValue, notifications, alertCount }) {
  const receita = revenue.total * periodoFactorValue

  return (
    <section className="view active">
      <div className="kpi-row">
        <KpiCard
          label="Receita mensal"
          value={fmt0(receita)}
          sub={periodoFactorValue === 1 ? 'período atual' : 'período filtrado'}
        />
        <KpiCard
          label="Custo com pessoal"
          value={fmt0(totals.custoTotal * periodoFactorValue)}
          sub={`${((totals.custoTotal / revenue.total) * 100).toFixed(1)}% da receita`}
        />
        <KpiCard
          label="Margem operacional"
          value={`${revenue.margemOperacional.toFixed(1)}%`}
          sub="sobre receita base"
          subClass="up"
        />
        <KpiCard
          label="Margem líquida"
          value={`${revenue.margemLiquida.toFixed(1)}%`}
          sub="sobre receita base"
          subClass="up"
        />
        <KpiCard
          label="Alertas ativos"
          value={alertCount}
          sub="frota em tempo real"
          subClass="down"
        />
      </div>

      <div className="grid-2">
        <div className="panel">
          <div className="panel-head">
            <h3>Receita x Custos (últimos 6 meses simulados)</h3>
            <span className="note">R$ mil</span>
          </div>
          <RevenueChart theme={theme} />
        </div>
        <div className="panel">
          <div className="panel-head">
            <h3>Composição do custo total</h3>
          </div>
          <CompositionChart theme={theme} />
        </div>
      </div>

      <div className="panel">
        <div className="panel-head">
          <h3>Feed de status da frota (tempo real simulado)</h3>
          <span className="note">atualiza automaticamente</span>
        </div>
        <div className="feed" style={{ maxHeight: 220 }}>
          {notifications.length === 0 && (
            <p style={{ color: 'var(--text-faint)', fontSize: 12.5 }}>
              Aguardando eventos da frota...
            </p>
          )}
          {notifications.slice(0, 8).map((n) => (
            <FeedItem key={n.id} notification={n} />
          ))}
        </div>
      </div>
    </section>
  )
}
