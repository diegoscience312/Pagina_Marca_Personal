import { motion } from 'framer-motion'
import SiteShell, { PageHeader } from '../components/SiteShell'
import { stack, noRecomiendo } from '../data/stack'
import { ArrowUpRight } from '../components/Icons'

const herramientas = stack.flatMap((c) => c.herramientas.map((t) => ({ ...t, categoria: c.categoria })))
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-')

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
})

function Bloque({ titulo, texto, color }) {
  return (
    <div className="rounded-2xl bg-white/[0.03] ring-1 ring-white/[0.06] p-4 md:p-5">
      <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color }}>
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
        {titulo}
      </p>
      <p className="mt-2 text-[14px] md:text-[15px] text-white/70 leading-relaxed">{texto}</p>
    </div>
  )
}

function Herramienta({ t, i }) {
  const c = t.color ?? '#ffffff'
  return (
    <motion.article
      id={slug(t.nombre)}
      {...reveal(0.03 * i)}
      className="scroll-mt-24 relative overflow-hidden rounded-[26px] bg-[#141414] border border-white/[0.06] p-5 md:p-8"
    >
      {/* tinte de color de la herramienta */}
      <span aria-hidden="true" className="pointer-events-none absolute -top-28 -left-20 w-80 h-80 rounded-full blur-3xl opacity-[0.14]" style={{ background: c }} />

      <div className="relative grid md:grid-cols-[260px_1fr] gap-5 md:gap-10">
        {/* Columna izquierda: identidad */}
        <div className="flex md:flex-col gap-4 md:gap-5 items-start">
          <img src={t.logo} alt={t.nombre} className="w-14 h-14 md:w-[72px] md:h-[72px] rounded-[16px] md:rounded-[20px] object-cover bg-white ring-1 ring-white/10 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.8)]" />
          <div className="flex-1">
            <p className="text-[12px] text-white/40">{t.categoria}</p>
            <h2 className="mt-0.5 font-display text-[24px] md:text-[30px] font-bold tracking-tight leading-none">{t.nombre}</h2>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <span className="h-6 px-2.5 inline-flex items-center rounded-full text-[11px] font-semibold" style={{ background: `${c}22`, color: c }}>
                {t.precio}
              </span>
              {t.favorita && (
                <span className="h-6 px-2.5 inline-flex items-center rounded-full text-[11px] font-semibold bg-white/[0.08] text-white/80">
                  De mis favoritas
                </span>
              )}
            </div>
            <a
              href={t.url}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="hidden md:inline-flex mt-6 items-center gap-2 h-11 px-5 rounded-full bg-white text-black text-[14px] font-semibold hover:bg-white/90 transition-colors"
            >
              Probar {t.nombre} <ArrowUpRight />
            </a>
          </div>
        </div>

        {/* Columna derecha: cómo lo uso */}
        <div className="grid sm:grid-cols-2 gap-3 content-start">
          <div className="sm:col-span-2">
            <Bloque titulo="Cómo lo uso" texto={t.uso ?? t.para} color={c} />
          </div>
          {t.porque && <Bloque titulo="Por qué lo recomiendo" texto={t.porque} color={c} />}
          {t.ideal && <Bloque titulo="Ideal para" texto={t.ideal} color={c} />}
        </div>

        <a
          href={t.url}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="md:hidden inline-flex items-center justify-center gap-2 h-11 rounded-full bg-white text-black text-[14px] font-semibold"
        >
          Probar {t.nombre} <ArrowUpRight />
        </a>
      </div>
    </motion.article>
  )
}

export default function Stack() {
  return (
    <SiteShell>
      <PageHeader eyebrow="Mi AI stack" title="Las herramientas que realmente uso.">
        Nada de listas de 100 apps. Solo lo que uso cada semana, cómo lo uso y para quién lo recomiendo.
      </PageHeader>

      {/* Accesos rápidos */}
      <motion.nav {...reveal(0.05)} className="-mt-4 mb-8 md:mb-10 flex gap-2 overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0 md:flex-wrap pb-1" style={{ scrollbarWidth: 'none' }}>
        {herramientas.map((t) => (
          <a
            key={t.nombre}
            href={`#${slug(t.nombre)}`}
            className="shrink-0 inline-flex items-center gap-2 h-10 pl-1.5 pr-4 rounded-full bg-[#141414] border border-white/[0.06] text-[13px] font-medium text-white/80 hover:text-white transition-colors"
          >
            <img src={t.logo} alt="" className="w-7 h-7 rounded-full object-cover bg-white" />
            {t.nombre}
          </a>
        ))}
      </motion.nav>

      <div className="flex flex-col gap-3 md:gap-4">
        {herramientas.map((t, i) => <Herramienta key={t.nombre} t={t} i={i} />)}
      </div>

      {noRecomiendo.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight">Las probé y no las recomiendo</h2>
          <ul className="mt-6">
            {noRecomiendo.map((t) => (
              <li key={t.nombre} className="py-4 border-t border-white/[0.07] flex flex-col md:flex-row md:gap-6">
                <span className="font-semibold md:w-56 shrink-0">{t.nombre}</span>
                <span className="text-white/55">{t.porque}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="mt-12 text-[12px] text-white/30">
        Algunos links pueden ser de afiliado: si compras, me llevo una pequeña comisión sin costo extra para ti. Solo recomiendo lo que uso.
      </p>
    </SiteShell>
  )
}
