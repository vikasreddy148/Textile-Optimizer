import { jsPDF } from 'jspdf'
import autoTable from 'jspdf-autotable'

const formatDeadline = (dateStr) => {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleString(undefined, {
    month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit',
  })
}

const formatMinutes = (mins) => {
  if (mins == null || mins === 0) return '0 min'
  const h = Math.floor(mins / 60)
  const m = Math.round(mins % 60)
  return h > 0 ? `${h}h ${m}m` : `${m} min`
}

/**
 * Export schedule to CSV and trigger download.
 */
export function exportToCSV(schedule, stats) {
  const headers = ['#', 'Order', 'Color', 'Color Family', 'Quantity (m)', 'Order Type', 'Deadline', 'Cleaning (min)']
  const rows = (schedule || []).map((o) => [
    o.positionInSchedule ?? '',
    o.orderName ?? '',
    o.color ?? '',
    o.colorFamily ?? '',
    o.quantity ?? '',
    o.orderType ?? '',
    formatDeadline(o.deadline),
    o.cleaningTimeFromPrevious != null ? o.cleaningTimeFromPrevious : '',
  ])

  const csvContent = [
    headers.join(','),
    ...rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')),
  ].join('\n')

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `production-schedule-${new Date().toISOString().slice(0, 10)}.csv`
  link.click()
  URL.revokeObjectURL(url)
}

/**
 * Export schedule to PDF and trigger download.
 */
export function exportToPDF(schedule, stats) {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' })

  doc.setFontSize(16)
  doc.text('Production Schedule', 14, 15)
  doc.setFontSize(10)
  doc.setTextColor(100, 100, 100)
  doc.text(`Generated ${new Date().toLocaleString()}`, 14, 22)
  doc.setTextColor(0, 0, 0)

  if (stats) {
    doc.setFontSize(9)
    doc.text(
      `Cleaning: ${formatMinutes(stats.totalCleaningTime)} optimized | ${formatMinutes(stats.cleaningTimeSaved)} saved | Efficiency: ${stats.efficiencyScore != null ? stats.efficiencyScore + '%' : '-'}`,
      14,
      28
    )
  }

  const tableStartY = stats ? 34 : 28

  const tableHeaders = ['#', 'Order', 'Color', 'Family', 'Qty', 'Type', 'Deadline', 'Cleaning (min)']
  const tableRows = (schedule || []).map((o) => [
    o.positionInSchedule ?? '',
    o.orderName ?? '',
    o.color ?? '',
    o.colorFamily ?? '',
    o.quantity ?? '',
    o.orderType ?? '',
    formatDeadline(o.deadline),
    o.cleaningTimeFromPrevious != null ? o.cleaningTimeFromPrevious : '',
  ])

  autoTable(doc, {
    startY: tableStartY,
    head: [tableHeaders],
    body: tableRows,
    theme: 'grid',
    styles: { fontSize: 8 },
    headStyles: { fillColor: [68, 64, 60], textColor: 255 },
    margin: { left: 14, right: 14 },
  })

  doc.save(`production-schedule-${new Date().toISOString().slice(0, 10)}.pdf`)
}
