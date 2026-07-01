export default function FeedItem({ notification }) {
  const { tipo, titulo, msg, truckId, routeNome, time } = notification
  return (
    <div className={`feed-item ${tipo}`}>
      <div className="top">
        <b>{titulo}</b>
        <span>{time}</span>
      </div>
      <div>
        {truckId} · {routeNome}
      </div>
      {msg && <div className="sugestao">{msg}</div>}
    </div>
  )
}
