export default function TopBar({ activeView, onChangeView, theme, onToggleTheme, onExportCsv, onExportPdf }) {
  const tabs = [
    { key: 'overview', label: 'Visão Geral' },
    { key: 'financeiro', label: 'Financeiro' },
    { key: 'frota', label: 'Frota & Rotas' },
  ]

  return (
    <header className="topbar">
      <div className="brand">
        <div className="brand-mark">IF</div>
        <div className="brand-text">
          <b>I.F. TECNOLOGIA</b>
          <span>Logística &amp; Rastreamento</span>
        </div>
      </div>

      <nav className="tabs">
        {tabs.map((t) => (
          <button
            key={t.key}
            className={`tab-btn ${activeView === t.key ? 'active' : ''}`}
            onClick={() => onChangeView(t.key)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <div className="topbar-right">
        <button className="btn" onClick={onExportCsv}>⬇ CSV</button>
        <button className="btn" onClick={onExportPdf}>⬇ PDF</button>
        <div className="theme-toggle" onClick={onToggleTheme}>
          <div className="knob">{theme === 'dark' ? '☾' : '☀'}</div>
        </div>
      </div>
    </header>
  )
}
