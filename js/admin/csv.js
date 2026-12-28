// تصدير CSV يقرؤه Excel بالعربية (BOM) مع تعطيل صيغ الخلايا
const cell = (value) => {
  let text = String(value ?? '')
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`
  return `"${text.replace(/"/g, '""')}"`
}

export const toCsv = (rows) => rows.map((row) => row.map(cell).join(',')).join('\r\n')

export function downloadCsv(filename, rows) {
  const url = URL.createObjectURL(new Blob(['\uFEFF', toCsv(rows)], { type: 'text/csv;charset=utf-8' }))
  const link = Object.assign(document.createElement('a'), { href: url, download: filename })
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
