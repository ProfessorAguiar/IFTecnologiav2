// Dados reconstruídos e validados linha a linha:
// custoTotal = bruto + encargos(33% do bruto) + benef(R$1.520 x funcionarios)
// Conferido contra os 13 totais originais informados pelo professor.
export const payrollRaw = [
  { setor: 'Gerente Geral', func: 1, bruto: 8000, encargos: 2640, benef: 1520 },
  { setor: 'Coordenador Operacional', func: 1, bruto: 5500, encargos: 1815, benef: 1520 },
  { setor: 'Supervisor de Frota', func: 1, bruto: 4500, encargos: 1485, benef: 1520 },
  { setor: 'RH', func: 2, bruto: 8400, encargos: 2772, benef: 3040 },
  { setor: 'Financeiro', func: 2, bruto: 10800, encargos: 3564, benef: 3040 },
  { setor: 'Assistente Administrativo', func: 2, bruto: 8800, encargos: 2904, benef: 3040 },
  { setor: 'Comercial/Vendas', func: 3, bruto: 15000, encargos: 4950, benef: 4560 },
  { setor: 'Analista de Logística', func: 3, bruto: 15000, encargos: 4950, benef: 4560 },
  { setor: 'Auxiliar de Logística', func: 5, bruto: 29250, encargos: 9652.5, benef: 7600 },
  { setor: 'Motoristas', func: 15, bruto: 75000, encargos: 24750, benef: 22800 },
  { setor: 'Monitoramento', func: 3, bruto: 11500, encargos: 3795, benef: 4560 },
  { setor: 'Mecânicos', func: 4, bruto: 14000, encargos: 4620, benef: 6080 },
  { setor: 'Atendimento ao Cliente', func: 4, bruto: 10000, encargos: 3300, benef: 6080 },
]

export const payroll = payrollRaw.map((r) => ({
  ...r,
  custoTotal: r.bruto + r.encargos + r.benef,
}))

export const totals = payroll.reduce(
  (a, r) => ({
    func: a.func + r.func,
    bruto: a.bruto + r.bruto,
    encargos: a.encargos + r.encargos,
    benef: a.benef + r.benef,
    custoTotal: a.custoTotal + r.custoTotal,
  }),
  { func: 0, bruto: 0, encargos: 0, benef: 0, custoTotal: 0 }
)

export const periodoFactor = { atual: 1, anterior: 0.94, trimestre: 2.92 }

export const revenue = {
  fretes: 120000,
  armazenagem: 930000,
  total: 1050000,
  manutencao: 35000,
  seguros: 25000,
  sistemas: 5000,
  impostosReservas: 105169.87,
  margemOperacional: 34.3,
  margemLiquida: 29.1,
}

export const monthlySeries = {
  labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
  receita: [980, 1005, 1020, 1010, 1040, 1050],
  custos: [700, 705, 712, 715, 718, 721],
}
