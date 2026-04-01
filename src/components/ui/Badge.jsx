const variantStyles = {
  default: 'bg-verde-claro text-verde-oscuro',
  outlined: 'border border-verde-oscuro/20 text-verde-oscuro',
}

function Badge({ children, variant = 'default' }) {
  return (
    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${variantStyles[variant]}`}>
      {children}
    </span>
  )
}

export default Badge
