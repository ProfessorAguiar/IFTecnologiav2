export default function KpiCard({ label, value, sub, subClass = '' }) {
  return (
    <div className="kpi-card">
      <div className="lbl">{label}</div>
      <div className="val">{value}</div>
      {sub && <div className={`sub ${subClass}`}>{sub}</div>}
    </div>
  )
}
