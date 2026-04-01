import { useState } from 'react'
import useData from '../../hooks/useData'
import { assetUrl } from '../../utils/helpers'

function Header() {
  const { data: site } = useData('site')
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Programas', href: '#programas' },
    { label: 'Impacto', href: '#impacto' },
    { label: 'Contacto', href: '#contacto' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-verde-oscuro/10">
      <nav className="max-w-5xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5">
          {site?.logo ? (
            <>
              <img
                src={assetUrl(site.logo)}
                alt={site.nombre || 'Horizontes Igualitarios'}
                className="h-8 hidden md:block"
              />
              <img
                src={assetUrl(site.isotipo || site.logo_cuadrado || site.logo)}
                alt={site.nombre || 'Horizontes Igualitarios'}
                className="h-8 w-8 object-contain md:hidden"
              />
            </>
          ) : (
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-verde-oscuro rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
              </div>
              <div className="leading-tight">
                <span className="font-semibold text-sm text-verde-oscuro">Horizontes Igualitarios</span>
                <span className="block text-[11px] text-text-light uppercase tracking-wider font-normal">
                  Social · Educativo · Deportivo
                </span>
              </div>
            </div>
          )}
        </a>

        {/* Nav desktop */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-text-mid hover:text-verde-oscuro transition-colors focus:outline-none focus:ring-2 focus:ring-verde-medio rounded"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA desktop */}
        <a
          href="#contacto"
          className="hidden md:inline-flex bg-verde-oscuro text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-verde-hover transition-colors focus:outline-none focus:ring-2 focus:ring-verde-medio focus:ring-offset-2"
        >
          Sumate
        </a>

        {/* Hamburger mobile */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 text-text-mid hover:text-verde-oscuro focus:outline-none focus:ring-2 focus:ring-verde-medio rounded"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          {menuOpen ? (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Drawer mobile */}
      {menuOpen && (
        <div className="md:hidden fixed inset-0 top-16 z-40">
          <div className="absolute inset-0 bg-black/30" onClick={() => setMenuOpen(false)} />
          <div className="relative bg-white border-t border-verde-oscuro/10 shadow-lg">
            <ul className="flex flex-col py-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block px-6 py-3 text-sm font-medium text-text-mid hover:bg-verde-claro hover:text-verde-oscuro transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="px-4 pt-2 pb-3">
                <a
                  href="#contacto"
                  onClick={() => setMenuOpen(false)}
                  className="block text-center bg-verde-oscuro text-white px-4 py-2.5 rounded-md text-sm font-medium hover:bg-verde-hover transition-colors"
                >
                  Sumate
                </a>
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header
