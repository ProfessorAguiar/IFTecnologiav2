# I.F. TECNOLOGIA — Dashboard de Monitoramento (React + Vite)

Dashboard interativo para a empresa fictícia **I.F. TECNOLOGIA** (logística e rastreamento de frotas), desenvolvido em **React 18 + Vite + JavaScript puro** (sem TypeScript).

## Stack

- **React 18** + **Vite 5**
- **react-leaflet** + **Leaflet** — mapa do Rio de Janeiro com simulação de frota e incidentes
- **chart.js** + **react-chartjs-2** — gráficos financeiros
- **jsPDF** + **jspdf-autotable** — exportação em PDF
- CSS puro com variáveis (tema claro/escuro), sem framework de UI

## Como rodar

```bash
npm install
npm run dev
```

Abra o endereço exibido no terminal (normalmente `http://localhost:5173`).

Build de produção:

```bash
npm run build
npm run preview
```

## Estrutura

```
src/
├── App.jsx                 # orquestra views, filtros, tema e simulação de frota
├── main.jsx                # entry point
├── index.css                # design tokens + estilos globais (tema claro/escuro)
├── data/
│   ├── payroll.js          # folha de pagamento validada (13 setores) + receita
│   └── fleet.js             # rotas reais do Rio, frota inicial, tipos de incidente
├── hooks/
│   ├── useTheme.js          # alternância claro/escuro
│   └── useFleetSimulation.js # movimento dos caminhões + geração de incidentes/push
├── utils/
│   ├── format.js             # formatação de moeda/hora (pt-BR)
│   └── exporters.js          # exportação CSV e PDF
└── components/
    ├── TopBar.jsx / Sidebar.jsx / KpiCard.jsx / Toast.jsx / FeedItem.jsx
    ├── charts/                # RevenueChart, CompositionChart, SectorChart
    ├── map/FleetMap.jsx       # mapa Leaflet com rotas, caminhões e incidentes
    └── views/                 # OverviewView, FinanceiroView, FrotaView
```

## Funcionalidades

- **Tema claro/escuro** com tokens de design dedicados (paleta "asfalto + sinal teal/âmbar")
- **3 abas**: Visão Geral, Financeiro, Frota & Rotas
- **Filtros avançados**: período (afeta KPIs financeiros), setor (destaca linha na tabela), status da frota
- **Exportação CSV e PDF** da folha de pagamento e demonstrativo financeiro
- **Mapa do Rio de Janeiro** com 4 rotas reais (Centro↔Penha, Barra↔Recreio, Caxias↔Caju via Av. Brasil, Niterói↔Centro) e caminhões se movendo em tempo real
- **Simulação de incidentes** (acidente, trânsito intenso, alerta de segurança pública) com notificações push (toast) + central de notificações + sugestão de rota alternativa

## Nota sobre dados financeiros

Os valores de folha de pagamento foram auditados linha a linha contra a fórmula `Custo Total = Bruto + Encargos(33%) + Benefícios(R$1.520/funcionário)`. Os rótulos do "Resumo Geral" fornecido originalmente estavam trocados; os valores corretos estão documentados em `src/data/payroll.js` e exibidos no banner da aba Financeiro.

## Nota sobre a API de trânsito/segurança

Não há integração com uma API real de trânsito/criminalidade do Rio de Janeiro (nenhuma está disponível gratuitamente sem chave/contrato). Os incidentes são gerados client-side em `useFleetSimulation.js`, mas usando coordenadas geográficas reais — suficiente para fins didáticos de simulação de operação.
