import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { navLinks, redes, perfil } from '../data/perfil'
import { Menu, Close, Instagram, TikTok, LinkedIn } from './Icons'

const redIcon = { instagram: Instagram, tiktok: TikTok, linkedin: LinkedIn }

export function SocialIcons({ className = '' }) {
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {redes.map((r) => {
        const Icon = redIcon[r.id]
        return (
          <a
            key={r.id}
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${r.label} ${r.handle}`}
            className="grid place-items-center w-10 h-10 rounded-full text-white/55 hover:text-white hover:bg-white/[0.06] transition-colors"
          >
            <Icon />
          </a>
        )
      })}
    </div>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => setOpen(false), [location.pathname])

  // Evita que la página se mueva atrás del menú abierto
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header className="sticky top-0 z-40">
      <div className="absolute inset-0 bg-[#0a0a0a]/75 backdrop-blur-xl border-b border-white/[0.06]" />
      <div className="relative max-w-5xl mx-auto px-4 md:px-6 h-14 md:h-16 flex items-center justify-between">
        <Link to="/" className="font-display text-[20px] md:text-[22px] font-bold tracking-tight text-white">
          ortegoat<span className="text-white/40">.</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.slice(1).map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `px-3 py-2 rounded-full text-[13px] transition-colors ${
                  isActive ? 'text-white bg-white/[0.07]' : 'text-white/55 hover:text-white'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          className="md:hidden grid place-items-center w-10 h-10 -mr-2 rounded-full text-white/80 hover:bg-white/[0.06] cursor-pointer"
        >
          <Menu />
        </button>
      </div>

      {/* Menú lateral (celular): sale desde la derecha */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="fondo"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
              className="md:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            />
            <motion.nav
              key="panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 380, damping: 38 }}
              className="md:hidden fixed top-0 right-0 bottom-0 z-50 w-[80%] max-w-[320px] flex flex-col bg-[#0a0a0a]/95 backdrop-blur-xl border-l border-white/[0.08]"
            >
              <div className="h-14 px-5 flex items-center justify-between border-b border-white/[0.06]">
                <span className="font-display text-[18px] font-bold tracking-tight">
                  ortegoat<span className="text-white/40">.</span>
                </span>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Cerrar menú"
                  className="grid place-items-center w-10 h-10 -mr-2 rounded-full text-white/80 hover:bg-white/[0.06] cursor-pointer"
                >
                  <Close />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-5 py-3 flex flex-col">
                {navLinks.map((l, i) => (
                  <motion.div
                    key={l.to}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.05 + i * 0.03 }}
                  >
                    <NavLink
                      to={l.to}
                      end
                      className={({ isActive }) =>
                        `block py-3.5 font-display text-[17px] border-b border-white/[0.06] ${
                          isActive ? 'text-white' : 'text-white/60'
                        }`
                      }
                    >
                      {l.label}
                    </NavLink>
                  </motion.div>
                ))}
              </div>
              <div className="px-5 pb-6 pt-3 border-t border-white/[0.06]">
                <SocialIcons className="-ml-2" />
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}

function Footer() {
  return (
    <footer className="max-w-5xl mx-auto px-4 md:px-6 mt-6">
      <div className="py-10 border-t border-white/[0.06] flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        <p className="text-[13px] text-white/35">
          © {new Date().getFullYear()} {perfil.nombre} · Hecho con IA, revisado por humano.
        </p>
        <SocialIcons className="-ml-2 md:-mr-2" />
      </div>
    </footer>
  )
}

// Layout común: header + contenido + footer, con estilo de vidrio ahumado.
export default function SiteShell({ children }) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div data-lq="ahumado" className="relative isolate">
      {/* Fondo: luz suave arriba, el resto oscuro */}
      <div aria-hidden="true" className="lq-fondo lq-fondo-luz fixed inset-0 -z-10" />
      <div className="relative min-h-[100dvh] bg-[#0a0a0a] text-white overflow-x-hidden">
        <div className="relative z-10">
          <Header />
          <main className="max-w-5xl mx-auto px-4 md:px-6">{children}</main>
          <Footer />
        </div>
      </div>
    </div>
  )
}

// Encabezado estándar para páginas internas
export function PageHeader({ eyebrow, title, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="pt-8 md:pt-20 pb-7 md:pb-14"
    >
      {eyebrow && (
        <p className="text-[11px] md:text-[13px] uppercase tracking-[0.18em] text-white/45 mb-3 md:mb-4">{eyebrow}</p>
      )}
      <h1 className="font-display text-[30px] leading-[1.05] md:text-6xl font-bold tracking-tight text-balance">{title}</h1>
      {children && <div className="mt-3 md:mt-5 text-[15px] md:text-lg text-white/55 max-w-2xl leading-relaxed">{children}</div>}
    </motion.div>
  )
}
