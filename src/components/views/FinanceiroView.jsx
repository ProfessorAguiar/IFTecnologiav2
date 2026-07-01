import KpiCard from '../KpiCard'
import SectorChart from '../charts/SectorChart'
import { payroll, totals, revenue } from '../../data/payroll'
import { fmt, fmt0 } from '../../utils/format'

export default function FinanceiroView({ theme, setorFiltro, periodoFactorValue }) {
  return (
    <section className="view active">
      <div className="note-banner">
        <b>Nota didática:</b>&nbsp;ao conferir os dados originais linha a linha (Bruto → Encargos
        33% → Benefícios R$1.520/funcionário → Custo Total), os rótulos do &quot;Resumo
        Geral&quot; estavam trocados na fonte. Os valores corretos, recalculados e validados
        contra as 13 linhas de setor, são exibidos abaixo — um bom exemplo de auditoria de
        planilha para discutir com a turma.
      </div>

      <div className="kpi-row">
        <KpiCard label="Total funcionários" value={totals.func} sub="13 setores" />
        <KpiCard label="Salários brutos" value={fmt0(totals.bruto * periodoFactorValue)} sub="folha base" />
        <KpiCard
          label="Encargos (33%)"
          value={fmt0(totals.encargos * periodoFactorValue)}
          sub="INSS+FGTS+RAT/Terc."
        />
        <KpiCard
          label="Benefícios"
          value={fmt0(totals.benef * periodoFactorValue)}
          sub="VR+VT · R$1.520/func"
        />
        <KpiCard
          label="Custo total folha"
          value={fmt0(totals.custoTotal * periodoFactorValue)}
          sub="34% da receita"
          subClass="down"
        />
      </div>

      <div className="panel">
        <div className="panel-head">
          <h3>Demonstrativo de custos com pessoal por setor</h3>
          <span className="note">
            {setorFiltro === 'todos' ? '13 setores · 46 funcionários' : `destacando: ${setorFiltro}`}
          </span>
        </div>
        <table>
          <thead>
            <tr>
              <th>Setor</th>
              <th>Funcionários</th>
              <th>Salário Bruto</th>
              <th>Encargos (33%)</th>
              <th>Benefícios</th>
              <th>Custo Total</th>
            </tr>
          </thead>
          <tbody>
            {payroll.map((r) => (
              <tr key={r.setor} className={setorFiltro === r.setor ? 'highlight' : ''}>
                <td className="name">{r.setor}</td>
                <td>{r.func}</td>
                <td>{fmt(r.bruto)}</td>
                <td>{fmt(r.encargos)}</td>
                <td>{fmt(r.benef)}</td>
                <td>{fmt(r.custoTotal)}</td>
              </tr>
            ))}
            <tr className="foot-row">
              <td className="name">TOTAL GERAL</td>
              <td>{totals.func}</td>
              <td>{fmt(totals.bruto)}</td>
              <td>{fmt(totals.encargos)}</td>
              <td>{fmt(totals.benef)}</td>
              <td>{fmt(totals.custoTotal)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="charts-row">
        <div className="panel">
          <div className="panel-head">
            <h3>Custo total por setor</h3>
          </div>
          <SectorChart theme={theme} />
        </div>
        <div className="panel">
          <div className="panel-head">
            <h3>Demonstrativo financeiro simplificado</h3>
          </div>
          <table style={{ fontSize: 12.5 }}>
            <tbody>
              <tr><td className="name">Fretes contratados</td><td style={{ textAlign: 'right' }}>{fmt(revenue.fretes)}</td></tr>
              <tr><td className="name">Armazenagem</td><td style={{ textAlign: 'right' }}>{fmt(revenue.armazenagem)}</td></tr>
              <tr>
                <td className="name" style={{ color: 'var(--teal)', fontWeight: 700 }}>Receita mensal total</td>
                <td style={{ textAlign: 'right', color: 'var(--teal)', fontWeight: 700 }}>{fmt(revenue.total)}</td>
              </tr>
              <tr><td className="name">Folha de pagamento</td><td style={{ textAlign: 'right' }}>{fmt(totals.custoTotal)}</td></tr>
              <tr><td className="name">Manutenção de frota</td><td style={{ textAlign: 'right' }}>{fmt(revenue.manutencao)}</td></tr>
              <tr><td className="name">Seguros</td><td style={{ textAlign: 'right' }}>{fmt(revenue.seguros)}</td></tr>
              <tr><td className="name">Sistemas e tecnologia</td><td style={{ textAlign: 'right' }}>{fmt(revenue.sistemas)}</td></tr>
              <tr><td className="name">Impostos e reservas (15%)</td><td style={{ textAlign: 'right' }}>{fmt(revenue.impostosReservas)}</td></tr>
              <tr>
                <td className="name" style={{ color: 'var(--amber)', fontWeight: 700 }}>Lucro líquido estimado</td>
                <td style={{ textAlign: 'right', color: 'var(--amber)', fontWeight: 700 }}>
                  {fmt(
                    revenue.total -
                      totals.custoTotal -
                      revenue.manutencao -
                      revenue.seguros -
                      revenue.sistemas -
                      revenue.impostosReservas
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
