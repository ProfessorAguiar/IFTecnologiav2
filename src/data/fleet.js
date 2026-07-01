// Coordenadas aproximadas de pontos reais do Rio de Janeiro,
// usadas para a simulação de rotas (não é roteamento real via API).
export const routes = {
  R1: {
    nome: 'Centro → Penha (Linha Vermelha)',
    pts: [
      [-22.9068, -43.1729],
      [-22.887, -43.205],
      [-22.87, -43.23],
      [-22.855, -43.255],
      [-22.8419, -43.2796],
    ],
  },
  R2: {
    nome: 'Barra da Tijuca → Recreio',
    pts: [
      [-23.0045, -43.3653],
      [-23.012, -43.4],
      [-23.021, -43.435],
      [-23.0303, -43.4664],
    ],
  },
  R3: {
    nome: 'Duque de Caxias → Porto do Caju (Av. Brasil)',
    pts: [
      [-22.7858, -43.3117],
      [-22.81, -43.29],
      [-22.84, -43.26],
      [-22.86, -43.24],
      [-22.8745, -43.2241],
    ],
  },
  R4: {
    nome: 'Niterói → Centro (Ponte Rio-Niterói)',
    pts: [
      [-22.8832, -43.1034],
      [-22.895, -43.13],
      [-22.902, -43.155],
      [-22.9068, -43.1729],
    ],
  },
}

export const initialFleet = [
  {
    id: 'IF-0231',
    placa: 'RJK-2A31',
    motorista: 'C. Almeida',
    route: 'R1',
    cargo: 'Carga geral · 8t',
    progress: 0.05,
    speed: 0.0026,
    status: 'em_rota',
  },
  {
    id: 'IF-0455',
    placa: 'RJK-7H10',
    motorista: 'M. Souza',
    route: 'R2',
    cargo: 'Eletrônicos · 4t',
    progress: 0.3,
    speed: 0.0019,
    status: 'em_rota',
  },
  {
    id: 'IF-0102',
    placa: 'RJK-4D88',
    motorista: 'P. Lima',
    route: 'R3',
    cargo: 'Insumos industriais · 12t',
    progress: 0.55,
    speed: 0.0022,
    status: 'parado',
  },
  {
    id: 'IF-0789',
    placa: 'RJK-1F02',
    motorista: 'A. Rocha',
    route: 'R4',
    cargo: 'Carga refrigerada · 6t',
    progress: 0.1,
    speed: 0.003,
    status: 'em_rota',
  },
]

export const incidentTypes = [
  {
    tipo: 'acidente',
    titulo: 'Acidente reportado',
    icon: '!',
    sugestoes: [
      'Sugestão: desviar pela Linha Amarela',
      'Sugestão: aguardar liberação da via — ETA +18min',
      'Sugestão: rota alternativa via Av. Brasil sentido Centro',
    ],
  },
  {
    tipo: 'transito',
    titulo: 'Trânsito intenso',
    icon: '≡',
    sugestoes: [
      'Sugestão: seguir por rota alternativa sugerida pelo sistema',
      'Sugestão: aguardar 10min — fluxo deve normalizar',
      'Sugestão: desviar via Linha Vermelha',
    ],
  },
  {
    tipo: 'seguranca',
    titulo: 'Alerta de segurança pública',
    icon: '⚠',
    sugestoes: [
      'Sugestão: motorista orientado a evitar parada na região',
      'Sugestão: rota alternativa acionada automaticamente',
      'Sugestão: monitoramento reforçado via central até liberação',
    ],
  },
]

export function interpolate(pts, progress) {
  const segCount = pts.length - 1
  const segF = Math.min(progress, 0.999) * segCount
  const segI = Math.floor(segF)
  const segP = segF - segI
  const a = pts[segI]
  const b = pts[Math.min(segI + 1, pts.length - 1)]
  return [a[0] + (b[0] - a[0]) * segP, a[1] + (b[1] - a[1]) * segP]
}

export function statusLabel(s) {
  return { em_rota: 'Em rota', parado: 'Parado', alerta: 'Em alerta', entregue: 'Entregue' }[s]
}

export function statusBadgeClass(s) {
  return { em_rota: 'ok', parado: 'warn', alerta: 'bad', entregue: 'info' }[s]
}
