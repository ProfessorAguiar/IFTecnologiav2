import { useEffect, useRef, useState, useCallback } from 'react'
import { routes, initialFleet, incidentTypes, interpolate } from '../data/fleet'
import { nowTime } from '../utils/format'

let uid = 0
const nextId = () => `n${Date.now()}_${uid++}`

export function useFleetSimulation() {
  const [fleet, setFleet] = useState(initialFleet)
  const [notifications, setNotifications] = useState([])
  const [incidents, setIncidents] = useState([])
  const fleetRef = useRef(fleet)
  fleetRef.current = fleet

  const addNotification = useCallback((entry) => {
    setNotifications((prev) => [{ ...entry, id: nextId(), time: nowTime() }, ...prev].slice(0, 60))
  }, [])

  // movimento dos caminhões
  useEffect(() => {
    const t = setInterval(() => {
      setFleet((prev) =>
        prev.map((truck) => {
          if (truck.status !== 'em_rota') return truck
          let progress = truck.progress + truck.speed
          if (progress >= 1) {
            progress = 0
            addNotification({
              tipo: 'entrega',
              titulo: 'Entrega concluída',
              msg: 'Rota reiniciada para o próximo carregamento.',
              truckId: truck.id,
              routeNome: routes[truck.route].nome,
            })
          }
          return { ...truck, progress }
        })
      )
    }, 900)
    return () => clearInterval(t)
  }, [addNotification])

  // gera incidentes aleatórios em caminhões "em_rota"
  useEffect(() => {
    const t = setInterval(() => {
      const candidates = fleetRef.current.filter((f) => f.status === 'em_rota')
      if (candidates.length === 0) return
      const truck = candidates[Math.floor(Math.random() * candidates.length)]
      const it = incidentTypes[Math.floor(Math.random() * incidentTypes.length)]
      const msg = it.sugestoes[Math.floor(Math.random() * it.sugestoes.length)]
      const pos = interpolate(routes[truck.route].pts, truck.progress)
      const incidentId = nextId()

      setFleet((prev) => prev.map((f) => (f.id === truck.id ? { ...f, status: 'alerta' } : f)))

      addNotification({
        tipo: it.tipo,
        titulo: it.titulo,
        msg,
        truckId: truck.id,
        routeNome: routes[truck.route].nome,
      })

      setIncidents((prev) => [
        ...prev,
        { id: incidentId, tipo: it.tipo, titulo: it.titulo, msg, truckId: truck.id, routeNome: routes[truck.route].nome, pos },
      ])

      // remove o pino do mapa após 25s
      setTimeout(() => {
        setIncidents((prev) => prev.filter((i) => i.id !== incidentId))
      }, 25000)

      // caminhão volta a circular após 14s
      setTimeout(() => {
        setFleet((prev) => prev.map((f) => (f.id === truck.id ? { ...f, status: 'em_rota' } : f)))
      }, 14000)
    }, 11000)
    return () => clearInterval(t)
  }, [addNotification])

  const alertCount = fleet.filter((f) => f.status === 'alerta').length

  return { fleet, notifications, incidents, alertCount }
}
