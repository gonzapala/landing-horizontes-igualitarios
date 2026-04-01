import useData from '../../hooks/useData'
import { formatNumber } from '../../utils/helpers'
import LoadingSpinner from '../ui/LoadingSpinner'

function Hero() {
  const { data: site, loading: loadingSite } = useData('site')
  const { data: impacto, loading: loadingImpacto } = useData('impacto')

  if (loadingSite) return <LoadingSpinner />

  const stats = impacto?.estadisticas?.slice(0, 3) || []

  return (
    <section className="bg-verde-oscuro px-4 md:px-8 py-16 md:py-20 relative overflow-hidden">
      {/* Decorativo */}
      <div className="absolute -right-20 -top-20 w-80 h-80 md:w-[400px] md:h-[400px] rounded-full border-[60px] border-white/5 pointer-events-none" />
      <div className="absolute right-16 -bottom-28 w-60 h-60 md:w-72 md:h-72 rounded-full border-[40px] border-white/5 pointer-events-none" />

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center relative z-10">
        {/* Texto */}
        <div>
          <div className="inline-flex items-center gap-1.5 bg-white/12 text-white/85 px-3 py-1 rounded-full text-xs font-medium tracking-wide uppercase mb-5">
            <span className="w-1.5 h-1.5 bg-white/60 rounded-full" />
            Asociación Civil · Santiago del Estero
          </div>

          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl text-white font-bold leading-tight mb-4">
            Construimos <em className="italic text-white/75">horizontes</em> de igualdad
          </h1>

          <p className="text-sm md:text-base text-white/80 leading-relaxed mb-8 max-w-lg">
            {site?.descripcion_corta || 'Trabajamos por la igualdad de oportunidades a través de programas sociales, educativos y deportivos en nuestra comunidad.'}
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#programas"
              className="bg-white text-verde-oscuro px-5 py-3 rounded-lg font-semibold text-sm hover:bg-crema transition-colors focus:outline-none focus:ring-2 focus:ring-verde-medio focus:ring-offset-2 focus:ring-offset-verde-oscuro"
            >
              Conocé nuestro trabajo
            </a>
            <a
              href="#contacto"
              className="border border-white/40 text-white px-5 py-3 rounded-lg font-medium text-sm hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-verde-medio"
            >
              Ser voluntario
            </a>
          </div>
        </div>

        {/* Stats card */}
        {!loadingImpacto && stats.length > 0 && (
          <div className="bg-white/10 border border-white/20 rounded-2xl p-6 md:p-8 flex flex-col gap-4">
            {stats.map((stat, i) => (
              <div key={stat.label}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center shrink-0">
                    <StatIcon tipo={stat.icono} />
                  </div>
                  <div>
                    <strong className="block text-xl md:text-2xl font-display font-bold text-white leading-none">
                      {formatNumber(stat.numero)}
                    </strong>
                    <span className="text-xs text-white/70">{stat.label}</span>
                  </div>
                </div>
                {i < stats.length - 1 && <div className="h-px bg-white/15 mt-4" />}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

function StatIcon({ tipo }) {
  const cls = "w-5 h-5 fill-white/80"
  switch (tipo) {
    case 'family':
      return (
        <svg className={cls} viewBox="0 0 24 24">
          <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
        </svg>
      )
    case 'calendar':
      return (
        <svg className={cls} viewBox="0 0 24 24">
          <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z" />
        </svg>
      )
    case 'people':
      return (
        <svg className={cls} viewBox="0 0 24 24">
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
        </svg>
      )
    default:
      return (
        <svg className={cls} viewBox="0 0 24 24">
          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
        </svg>
      )
  }
}

export default Hero
