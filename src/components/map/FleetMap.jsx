import { MapContainer, TileLayer, Marker, Polyline, Popup } from 'react-leaflet'
import L from 'leaflet'
import { routes, interpolate, statusLabel } from '../../data/fleet'
import 'leaflet/dist/leaflet.css'

const truckIcon = L.divIcon({ className: 'truck-pin', iconSize: [14, 14] })
const incidentIcon = (tipo, label) =>
  L.divIcon({ className: `incident-pin ${tipo}`, html: label, iconSize: [16, 16] })

export default function FleetMap({ fleet, incidents }) {
  return (
    <MapContainer center={[-22.905, -43.27]} zoom={11} id="map" scrollWheelZoom={true}>
      <TileLayer
        attribution="&copy; OpenStreetMap &copy; CARTO"
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        maxZoom={19}
      />

      {Object.values(routes).map((r) => (
        <Polyline
          key={r.nome}
          positions={r.pts}
          pathOptions={{ color: '#00c2a8', weight: 3, opacity: 0.55, dashArray: '1,8' }}
        />
      ))}

      {fleet.map((truck) => {
        const pos = interpolate(routes[truck.route].pts, truck.progress)
        return (
          <Marker key={truck.id} position={pos} icon={truckIcon}>
            <Popup>
              <b>{truck.id}</b> · {truck.placa}
              <br />
              {routes[truck.route].nome}
              <br />
              Motorista: {truck.motorista}
              <br />
              Carga: {truck.cargo}
              <br />
              Status: {statusLabel(truck.status)}
            </Popup>
          </Marker>
        )
      })}

      {incidents.map((inc) => (
        <Marker key={inc.id} position={inc.pos} icon={incidentIcon(inc.tipo, inc.titulo[0])}>
          <Popup>
            <b>{inc.titulo}</b>
            <br />
            {inc.truckId} · {inc.routeNome}
            <br />
            {inc.msg}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}
