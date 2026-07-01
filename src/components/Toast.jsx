import { useEffect, useState, useRef } from 'react'

export default function ToastStack({ notifications }) {
  const [visible, setVisible] = useState([])
  const seenIds = useRef(new Set())

  useEffect(() => {
    if (notifications.length === 0) return
    const latest = notifications[0]
    if (seenIds.current.has(latest.id)) return
    seenIds.current.add(latest.id)

    setVisible((prev) => [...prev, latest])
    const t = setTimeout(() => {
      setVisible((prev) => prev.filter((n) => n.id !== latest.id))
    }, 6000)
    return () => clearTimeout(t)
  }, [notifications])

  return (
    <div id="toast-wrap">
      {visible.map((n) => (
        <div key={n.id} className={`toast ${n.tipo}`}>
          <b>{n.titulo} · {n.truckId}</b>
          <p>{n.msg}</p>
        </div>
      ))}
    </div>
  )
}
