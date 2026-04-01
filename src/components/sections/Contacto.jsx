import { useState } from 'react'
import useData from '../../hooks/useData'
import SectionHeader from '../ui/SectionHeader'
import LoadingSpinner from '../ui/LoadingSpinner'

function Contacto() {
  const { data, loading, error } = useData('contacto')
  const [formState, setFormState] = useState({ nombre: '', email: '', asunto: 'Información general', mensaje: '' })
  const [enviado, setEnviado] = useState(false)
  const [enviando, setEnviando] = useState(false)

  if (loading) return <LoadingSpinner />
  if (error) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    setEnviando(true)
    // Simular envío
    setTimeout(() => {
      setEnviando(false)
      setEnviado(true)
      setFormState({ nombre: '', email: '', asunto: 'Información general', mensaje: '' })
    }, 1000)
  }

  const handleChange = (e) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  // Armar items de contacto condicionalmente
  const contactItems = []
  if (data?.email) {
    contactItems.push({ icon: 'email', label: 'Email', value: data.email, href: `mailto:${data.email}` })
  }
  if (data?.whatsapp) {
    contactItems.push({ icon: 'phone', label: 'WhatsApp', value: data.whatsapp, href: `https://wa.me/${data.whatsapp.replace(/\D/g, '')}` })
  }
  if (data?.telefono) {
    contactItems.push({ icon: 'phone', label: 'Teléfono', value: data.telefono, href: `tel:${data.telefono}` })
  }
  if (data?.direccion || data?.ciudad) {
    contactItems.push({ icon: 'location', label: 'Ubicación', value: data.direccion || `${data.ciudad}, ${data.provincia}` })
  }

  const redes = []
  if (data?.redes?.instagram) redes.push({ label: 'IG', url: data.redes.instagram })
  if (data?.redes?.facebook) redes.push({ label: 'FB', url: data.redes.facebook })

  return (
    <section id="contacto" className="bg-crema px-4 md:px-8 py-16 md:py-20">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="Escribinos"
          title="¿Cómo podemos ayudarte?"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mt-10">
          {/* Info */}
          <div className="flex flex-col gap-3">
            {contactItems.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 p-4 bg-white rounded-xl border border-verde-oscuro/10"
              >
                <div className="w-9 h-9 bg-verde-claro rounded-lg flex items-center justify-center shrink-0">
                  <ContactIcon tipo={item.icon} />
                </div>
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-text-light mb-0.5">
                    {item.label}
                  </span>
                  {item.href ? (
                    <a href={item.href} className="text-sm text-text-dark hover:text-verde-oscuro transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-sm text-text-dark">{item.value}</span>
                  )}
                </div>
              </div>
            ))}

            {/* Redes */}
            {redes.length > 0 && (
              <div className="flex items-center gap-3 p-4 bg-verde-claro rounded-xl border border-verde-oscuro/20">
                <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center shrink-0">
                  <ContactIcon tipo="redes" />
                </div>
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-text-light mb-1">
                    Redes sociales
                  </span>
                  <div className="flex gap-2">
                    {redes.map((red) => (
                      <a
                        key={red.label}
                        href={red.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-verde-oscuro text-white px-2 py-0.5 rounded text-[11px] font-semibold hover:bg-verde-hover transition-colors"
                      >
                        {red.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Placeholder si no hay datos */}
            {contactItems.length === 0 && redes.length === 0 && (
              <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-verde-oscuro/10">
                <div className="w-9 h-9 bg-verde-claro rounded-lg flex items-center justify-center shrink-0">
                  <ContactIcon tipo="location" />
                </div>
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-text-light mb-0.5">
                    Ubicación
                  </span>
                  <span className="text-sm text-text-dark">Santiago del Estero, Argentina</span>
                </div>
              </div>
            )}
          </div>

          {/* Formulario */}
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl p-6 md:p-8 border border-verde-oscuro/10"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <div className="flex flex-col gap-1">
                <label htmlFor="nombre" className="text-xs font-semibold uppercase tracking-wider text-text-light">
                  Nombre
                </label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  required
                  value={formState.nombre}
                  onChange={handleChange}
                  placeholder="Tu nombre"
                  className="border border-verde-oscuro/20 rounded-lg px-3 py-2.5 text-sm bg-crema text-text-dark placeholder:text-text-light/60 focus:outline-none focus:border-verde-oscuro transition-colors"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-text-light">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={handleChange}
                  placeholder="tu@email.com"
                  className="border border-verde-oscuro/20 rounded-lg px-3 py-2.5 text-sm bg-crema text-text-dark placeholder:text-text-light/60 focus:outline-none focus:border-verde-oscuro transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1 mb-3">
              <label htmlFor="asunto" className="text-xs font-semibold uppercase tracking-wider text-text-light">
                Asunto
              </label>
              <select
                id="asunto"
                name="asunto"
                value={formState.asunto}
                onChange={handleChange}
                className="border border-verde-oscuro/20 rounded-lg px-3 py-2.5 text-sm bg-crema text-text-dark focus:outline-none focus:border-verde-oscuro transition-colors"
              >
                <option>Información general</option>
                <option>Ser voluntario</option>
                <option>Donaciones</option>
                <option>Programas</option>
              </select>
            </div>

            <div className="flex flex-col gap-1 mb-4">
              <label htmlFor="mensaje" className="text-xs font-semibold uppercase tracking-wider text-text-light">
                Mensaje
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                required
                value={formState.mensaje}
                onChange={handleChange}
                placeholder="Escribí tu mensaje..."
                rows={4}
                className="border border-verde-oscuro/20 rounded-lg px-3 py-2.5 text-sm bg-crema text-text-dark placeholder:text-text-light/60 focus:outline-none focus:border-verde-oscuro transition-colors resize-y min-h-20"
              />
            </div>

            {enviado ? (
              <p className="text-sm text-verde-oscuro font-medium bg-verde-claro rounded-lg p-3 text-center">
                ¡Mensaje enviado! Nos pondremos en contacto pronto.
              </p>
            ) : (
              <button
                type="submit"
                disabled={enviando}
                className="w-full bg-verde-oscuro text-white py-3 rounded-lg text-sm font-semibold hover:bg-verde-hover transition-colors disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-verde-medio focus:ring-offset-2"
              >
                {enviando ? 'Enviando...' : 'Enviar mensaje'}
              </button>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}

function ContactIcon({ tipo }) {
  const cls = "w-4 h-4 text-verde-oscuro"
  switch (tipo) {
    case 'email':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="M22 4L12 13 2 4" />
        </svg>
      )
    case 'phone':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      )
    case 'location':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      )
    case 'redes':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98" />
        </svg>
      )
    default:
      return null
  }
}

export default Contacto
