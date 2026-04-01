function Card({ children, hover = false, className = '' }) {
  return (
    <div
      className={`bg-white rounded-xl border border-verde-oscuro/10 p-6 ${
        hover ? 'transition-all hover:-translate-y-1 hover:shadow-md' : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}

export default Card
