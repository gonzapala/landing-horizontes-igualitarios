import useData from '../../hooks/useData'
import { assetUrl } from '../../utils/helpers'

function Footer() {
  const { data: site } = useData('site')
  const { data: contacto } = useData('contacto')

  const footerLinks = [
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Programas', href: '#programas' },
    { label: 'Contacto', href: '#contacto' },
  ]

  const redes = []
  if (contacto?.redes?.instagram) redes.push({ label: 'IG', url: contacto.redes.instagram })
  if (contacto?.redes?.facebook) redes.push({ label: 'FB', url: contacto.redes.facebook })
  if (contacto?.redes?.youtube) redes.push({ label: 'YT', url: contacto.redes.youtube })

  return (
    <footer className="bg-text-dark py-10 px-4 md:px-8 text-white/70">
      <div className="max-w-5xl mx-auto">
        {/* Top */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-8 mb-8 border-b border-white/10">
          <div>
            {site?.logo_blanco ? (
              <img src={assetUrl(site.logo_blanco)} alt={site.nombre} className="h-8 mb-2" />
            ) : (
              <p className="text-white font-semibold text-base">
                {site?.nombre || 'Horizontes Igualitarios'}
              </p>
            )}
            <p className="text-xs text-white/50 mt-1">
              {site?.nombre_completo || 'Asociación Civil'} · {site?.subtitulo || 'Social, Educativo y Deportivo'}
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Links */}
            <ul className="hidden md:flex gap-6">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-xs text-white/60 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Redes */}
            {redes.length > 0 && (
              <div className="flex gap-2">
                {redes.map((red) => (
                  <a
                    key={red.label}
                    href={red.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={red.label}
                    className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center text-xs font-semibold text-white/70 hover:bg-white/20 transition-colors"
                  >
                    {red.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom */}
        <p className="text-xs text-white/35 text-center">
          © {new Date().getFullYear()} {site?.nombre_completo || 'Asociación Civil Horizontes Igualitarios'} · {contacto?.ciudad || 'Santiago del Estero'}, {contacto?.pais || 'Argentina'}
        </p>
      </div>
    </footer>
  )
}

export default Footer
