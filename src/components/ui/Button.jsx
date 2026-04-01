const variants = {
  primary: 'bg-verde-oscuro text-white hover:bg-verde-hover',
  outline: 'border-2 border-verde-oscuro text-verde-oscuro hover:bg-verde-claro',
  ghost: 'text-verde-oscuro hover:bg-verde-claro',
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
}

function Button({ variant = 'primary', size = 'md', href, onClick, disabled, loading, children, className = '' }) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-verde-medio focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    )
  }

  return (
    <button onClick={onClick} disabled={disabled || loading} className={classes}>
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {children}
    </button>
  )
}

export default Button
