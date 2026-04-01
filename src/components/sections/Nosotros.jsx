import useData from '../../hooks/useData'
import SectionHeader from '../ui/SectionHeader'
import LoadingSpinner from '../ui/LoadingSpinner'

function Nosotros() {
  const { data, loading, error } = useData('nosotros')

  if (loading) return <LoadingSpinner />
  if (error) return null

  const historia = data?.historia
  const mision = data?.mision
  const vision = data?.vision

  return (
    <section id="nosotros" className="bg-white px-4 md:px-8 py-16 md:py-20">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="Quiénes somos"
          title="Una organización comprometida con Santiago del Estero"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mt-10">
          {/* Historia */}
          <div className="space-y-4">
            {historia ? (
              historia.split('\n').filter(Boolean).map((parrafo, i) => (
                <p key={i} className="text-sm md:text-base text-text-mid leading-relaxed">
                  {parrafo}
                </p>
              ))
            ) : (
              <>
                <p className="text-sm md:text-base text-text-mid leading-relaxed">
                  La Asociación Civil Horizontes Igualitarios nació del compromiso de un grupo de vecinos con la igualdad de oportunidades en nuestra provincia.
                </p>
                <p className="text-sm md:text-base text-text-mid leading-relaxed">
                  A través de nuestras tres áreas de trabajo — social, educativa y deportiva — buscamos acompañar a las comunidades más vulnerables con programas concretos y sostenidos en el tiempo.
                </p>
              </>
            )}
          </div>

          {/* Misión y Visión */}
          <div className="flex flex-col gap-4">
            <div className="bg-verde-claro rounded-xl p-5 border-l-4 border-verde-oscuro">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-verde-oscuro mb-2">
                Misión
              </h4>
              <p className="text-sm text-text-mid leading-relaxed italic">
                {mision || 'Completar con la misión institucional de la ONG...'}
              </p>
            </div>
            <div className="bg-verde-claro rounded-xl p-5 border-l-4 border-verde-oscuro">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-verde-oscuro mb-2">
                Visión
              </h4>
              <p className="text-sm text-text-mid leading-relaxed italic">
                {vision || 'Completar con la visión a largo plazo de la organización...'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Nosotros
