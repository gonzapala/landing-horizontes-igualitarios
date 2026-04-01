import useData from '../../hooks/useData'
import SectionHeader from '../ui/SectionHeader'
import Badge from '../ui/Badge'
import LoadingSpinner from '../ui/LoadingSpinner'

const headerColors = [
  'bg-verde-oscuro',
  'bg-verde-medio',
  'bg-verde-claro',
]

function Programas() {
  const { data, loading, error } = useData('programas')

  if (loading) return <LoadingSpinner />
  if (error) return null

  const programas = (data || []).filter((p) => p.activo)

  return (
    <section id="programas" className="bg-white px-4 md:px-8 py-16 md:py-20">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="Áreas de trabajo"
          title="Nuestros programas"
          description="Tres líneas de acción complementarias que trabajan de forma articulada."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
          {programas.map((programa, i) => {
            const colorClass = headerColors[i % headerColors.length]
            const isLight = colorClass === 'bg-verde-claro'
            const number = String(i + 1).padStart(2, '0')

            return (
              <div
                key={programa.id}
                className="rounded-2xl overflow-hidden border border-verde-oscuro/10 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Header coloreado */}
                <div className={`${colorClass} p-6 relative`}>
                  <span
                    className={`font-display text-5xl font-bold leading-none absolute top-3 right-4 ${
                      isLight ? 'text-verde-oscuro/10' : 'text-white/15'
                    }`}
                  >
                    {number}
                  </span>
                  <div className="mb-3">
                    <ProgramaIcon tipo={programa.icono} light={isLight} />
                  </div>
                  <h3 className={`text-base font-semibold ${isLight ? 'text-verde-oscuro' : 'text-white'}`}>
                    {programa.titulo}
                  </h3>
                </div>

                {/* Body */}
                <div className="p-5 bg-white">
                  {programa.descripcion_corta ? (
                    <p className="text-sm text-text-mid leading-relaxed mb-3">
                      {programa.descripcion_corta}
                    </p>
                  ) : (
                    <p className="text-sm text-text-light italic leading-relaxed mb-3">
                      Descripción del programa — completar en programas.json
                    </p>
                  )}
                  <Badge>{programa.titulo.replace('Área ', '')}</Badge>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function ProgramaIcon({ tipo, light }) {
  const cls = `w-7 h-7 ${light ? 'text-verde-oscuro' : 'text-white'}`
  switch (tipo) {
    case 'community':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor">
          <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
        </svg>
      )
    case 'book':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      )
    case 'sport':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="10" fillOpacity="0" stroke="currentColor" strokeWidth="2" />
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 3.3l1.35-.95c1.82.56 3.37 1.76 4.38 3.34l-.39 1.34-1.35.46L13 6.7V5.3zm-3.35-.95L11 5.3v1.4L7.01 9.49l-1.35-.46-.39-1.34c1.01-1.58 2.56-2.78 4.38-3.34zM7.08 17.11l-1.14.1C4.73 15.81 4 13.99 4 12c0-.64.08-1.26.23-1.86l.93-.68 1.35.46L8.1 14.4l-1.02 2.71zm6.24 2.64c-.54.13-1.1.2-1.67.22l-.71-.98 1.02-2.71h2.08l1.02 2.71-.71.98c-.58-.02-1.14-.09-1.68-.22h.65zm4.76-2.74l-1.14-.1-1.02-2.71 1.59-4.48 1.35-.46.93.68c.15.6.23 1.22.23 1.86 0 1.99-.73 3.81-1.94 5.21z" />
        </svg>
      )
    default:
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      )
  }
}

export default Programas
