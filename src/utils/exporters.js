import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { fmt } from './format'

export function exportCsv(payroll, totals) {
  let csv = 'Setor;Funcionarios;Salario Bruto;Encargos 33%;Beneficios;Custo Total\n'
  payroll.forEach((r) => {
    csv += `${r.setor};${r.func};${r.bruto.toFixed(2)};${r.encargos.toFixed(2)};${r.benef.toFixed(2)};${r.custoTotal.toFixed(2)}\n`
  })
  csv += `TOTAL GERAL;${totals.func};${totals.bruto.toFixed(2)};${totals.encargos.toFixed(2)};${totals.benef.toFixed(2)};${totals.custoTotal.toFixed(2)}\n`

  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = 'IF_Tecnologia_folha_pessoal.csv'
  a.click()
  URL.revokeObjectURL(a.href)
}

export function exportPdf(payroll, totals) {
  const doc = new jsPDF()
  doc.setFontSize(16)
  doc.text('I.F. TECNOLOGIA — Demonstrativo Financeiro', 14, 16)
  doc.setFontSize(10)
  doc.setTextColor(120)
  doc.text('Custo com pessoal por setor · Documento gerado pelo dashboard de monitoramento', 14, 22)

  autoTable(doc, {
    startY: 28,
    head: [['Setor', 'Func.', 'Sal. Bruto', 'Encargos (33%)', 'Benefícios', 'Custo Total']],
    body: payroll.map((r) => [
      r.setor,
      r.func,
      fmt(r.bruto),
      fmt(r.encargos),
      fmt(r.benef),
      fmt(r.custoTotal),
    ]),
    foot: [
      [
        'TOTAL GERAL',
        totals.func,
        fmt(totals.bruto),
        fmt(totals.encargos),
        fmt(totals.benef),
        fmt(totals.custoTotal),
      ],
    ],
    styles: { fontSize: 8 },
    headStyles: { fillColor: [0, 140, 120] },
    footStyles: { fillColor: [20, 23, 28] },
  })

  let y = doc.lastAutoTable.finalY + 12
  doc.setFontSize(12)
  doc.setTextColor(0)
  doc.text('Resumo financeiro', 14, y)
  y += 6
  doc.setFontSize(10)
  doc.setTextColor(80)
  ;[
    ['Receita mensal total', 'R$ 1.050.000,00'],
    ['Custo total com pessoal', fmt(totals.custoTotal)],
    ['Margem operacional', '34,3%'],
    ['Margem líquida', '29,1%'],
  ].forEach((row) => {
    doc.text(row[0] + ':', 14, y)
    doc.text(row[1], 90, y)
    y += 6
  })

  doc.save('IF_Tecnologia_demonstrativo.pdf')
}
