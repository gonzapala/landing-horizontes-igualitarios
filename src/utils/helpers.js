export function formatNumber(value) {
  if (!value || value === '0') return '—'
  const num = Number(value)
  if (isNaN(num)) return value
  return num.toLocaleString('es-AR')
}
