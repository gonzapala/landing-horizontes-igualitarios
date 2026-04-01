import useData from '../../hooks/useData'
import { formatNumber } from '../../utils/helpers'
import LoadingSpinner from '../ui/LoadingSpinner'

function Impacto() {
  const { data, loading, error } = useData('impacto')

  if (loading) return <LoadingSpinner />
  if (error) return null

  const stats = data?.estadisticas || []

  return (
    <section id="impacto" className="bg-verde-oscuro px-4 md:px-8 py-16 md:py-20">
      <div className="max-w-5xl mx-auto text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-white/60 mb-2">
          Nuestro alcance
        </p>
        <h2 className="font-display text-2xl md:text-3xl text-white leading-tight mb-3">
          El impacto en números
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-10">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white/10 border border-white/15 rounded-xl p-5 md:p-6"
            >
              <p className="font-display text-3xl md:text-4xl font-bold text-white leading-none mb-2">
                {formatNumber(stat.numero)}
              </p>
              <p className="text-xs md:text-sm text-white/70 leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Impacto
