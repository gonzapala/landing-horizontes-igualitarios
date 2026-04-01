import useData from '../../hooks/useData'
import SectionHeader from '../ui/SectionHeader'
import LoadingSpinner from '../ui/LoadingSpinner'

function Valores() {
  const { data, loading, error } = useData('nosotros')

  if (loading) return <LoadingSpinner />
  if (error) return null

  const valores = data?.valores || []
  if (valores.length === 0) return null

  return (
    <section className="bg-crema px-4 md:px-8 py-16 md:py-20">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="Lo que nos guía"
          title="Nuestros valores"
          description="Estos principios orientan cada decisión y cada acción que tomamos como organización."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
          {valores.map((valor) => (
            <div
              key={valor.id}
              className="bg-white rounded-xl p-6 border border-verde-oscuro/10 transition-all hover:-translate-y-1 hover:border-verde-medio"
            >
              <div className="w-11 h-11 bg-verde-claro rounded-xl flex items-center justify-center mb-4">
                <ValorIcon tipo={valor.icono} />
              </div>
              <h3 className="text-base font-semibold text-text-dark mb-2">{valor.titulo}</h3>
              <p className="text-sm text-text-mid leading-relaxed">{valor.descripcion}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ValorIcon({ tipo }) {
  const cls = "w-5 h-5 text-verde-oscuro"
  switch (tipo) {
    case 'balance':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v18" />
          <path d="M5 7l7-4 7 4" />
          <path d="M3 13l2-6 2 6a4 4 0 0 1-4 0z" />
          <path d="M17 13l2-6 2 6a4 4 0 0 1-4 0z" />
        </svg>
      )
    case 'hands':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.5 2C10.57 2 9 3.57 9 5.5c0 .88.33 1.69.87 2.3L4.5 12.17c-.37.37-.37.97 0 1.34.37.37.97.37 1.34 0l3.17-3.17V17c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-6.66l3.17 3.17c.37.37.97.37 1.34 0 .37-.37.37-.97 0-1.34l-5.37-4.37c.54-.61.87-1.42.87-2.3C15 3.57 13.43 2 12.5 2z" />
        </svg>
      )
    case 'book':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          <path d="M8 7h8M8 11h6" />
        </svg>
      )
    case 'community':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor">
          <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
        </svg>
      )
    default:
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="10" fillOpacity="0.2" />
        </svg>
      )
  }
}

export default Valores
