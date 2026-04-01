function SectionHeader({ label, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'text-center mx-auto' : ''

  return (
    <div className={alignment}>
      {label && (
        <p className="text-xs font-semibold uppercase tracking-widest text-verde-medio mb-2">
          {label}
        </p>
      )}
      <h2 className="font-display text-2xl md:text-3xl text-text-dark leading-tight mb-3">
        {title}
      </h2>
      {description && (
        <p className={`text-sm md:text-base text-text-mid leading-relaxed max-w-xl ${align === 'center' ? 'mx-auto' : ''}`}>
          {description}
        </p>
      )}
    </div>
  )
}

export default SectionHeader
