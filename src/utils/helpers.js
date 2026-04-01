// Resuelve paths de assets del JSON para que funcionen con el base path de Vite
export function assetUrl(path) {
  if (!path) return ''
  if (path.startsWith('http')) return path
  const base = import.meta.env.BASE_URL
  // Quitar la barra inicial del path para evitar doble barra
  const clean = path.startsWith('/') ? path.slice(1) : path
  return `${base}${clean}`
}

export function formatNumber(value) {
  if (!value || value === '0') return '—'
  const num = Number(value)
  if (isNaN(num)) return value
  return num.toLocaleString('es-AR')
}
