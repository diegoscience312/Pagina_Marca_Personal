import { motion } from 'framer-motion'
import SiteShell from '../components/SiteShell'
import { ArrowUpRight } from '../components/Icons'

// Estilo minimalista (tipo Apple): blanco y grises sobre vidrio, sin color
const GRID = '#ffffff'
const GRID_URL = 'https://www.skool.com/the-grid-5633'

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
})

const comentarios = ['/imagenes/skool1.png', '/imagenes/skool2.png', '/imagenes/skool3.png', '/imagenes/skool4.png', '/imagenes/skool5.png']
const comentariosB = [comentarios[2], comentarios[4], comentarios[1], comentarios[3], comentarios[0]]

const cursos = ['Claude AI', 'Claude Cowork', 'Claude Code']

const extras = [
  { t: 'Templates y recursos', d: 'Listos para copiar y usar.', icono: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z' },
  { t: 'Tips cada semana', d: 'Lo nuevo de IA, sin ruido.', icono: 'M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z' },
  { t: 'Comunidad activa', d: 'Resuelve dudas con +1.7K personas que usan IA.', icono: 'M17 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM21 20v-1a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8', ancho: true },
]

function Icono({ d }) {
  return (
    <span className="grid place-items-center w-10 h-10 md:w-11 md:h-11 rounded-[12px] bg-white/[0.07] ring-1 ring-white/10 text-white/85">
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
    </span>
  )
}

function Columna({ items, reverse = false, className = '' }) {
  return (
    <motion.div
      className={`flex flex-col gap-3 ${className}`}
      animate={{ y: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
      transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
    >
      {[...items, ...items].map((src, i) => (
        <img key={i} src={src} alt="Comentario de un miembro en Skool" loading="lazy" className="w-full block rounded-2xl ring-1 ring-white/10" />
      ))}
    </motion.div>
  )
}

function BotonUnirse({ className = '' }) {
  return (
    <a
      href={GRID_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full text-[14px] font-semibold text-[#0a0a0a] transition-transform active:scale-[0.98] ${className}`}
      style={{ background: GRID }}
    >
      Únete gratis a The Grid <ArrowUpRight />
    </a>
  )
}

export default function Comunidad() {
  return (
    <SiteShell>
      {/* ── HERO ── */}
      <section className="pt-10 md:pt-16 grid md:grid-cols-[1.15fr_0.85fr] gap-10 md:gap-12 items-center">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 h-7 px-3 rounded-full bg-[#141414] text-[11px] font-semibold tracking-wide text-white/70"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white/70" />
            COMUNIDAD GRATIS DE IA
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.06 }}
            className="mt-5 font-display text-[34px] leading-[1.02] md:text-[56px] font-bold tracking-[-0.03em] text-balance"
          >
            Aprende IA gratis, <span className="text-white/45">con personas que ya la usan.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-4 text-[15px] md:text-lg text-white/60 leading-relaxed max-w-md"
          >
            The Grid es mi comunidad gratis en Skool: cursos, recursos y una comunidad activa para dominar las herramientas de IA que importan.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-7 flex flex-col sm:flex-row gap-3"
          >
            <BotonUnirse />
            <a href="#incluye" className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full border border-white/15 text-[14px] font-medium">
              ¿Qué incluye?
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-8 grid grid-cols-3 border-y border-white/[0.08]"
          >
            {[
              { v: '+1.7K', l: 'miembros' },
              { v: '3', l: 'cursos gratis' },
              { v: 'Semanal', l: 'tips nuevos' },
            ].map((d, i) => (
              <div key={d.l} className={`py-4 ${i > 0 ? 'pl-4 border-l border-white/[0.08]' : ''}`}>
                <dt className="font-display text-[22px] md:text-[28px] font-bold tracking-tight leading-none">{d.v}</dt>
                <dd className="mt-1 text-[12px] text-white/45">{d.l}</dd>
              </div>
            ))}
          </motion.dl>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-7 flex items-center gap-3"
          >
            <img src="/images/comunidad/profile.png" alt="Diego Ortega" className="w-10 h-10 rounded-full object-cover ring-1 ring-white/15" />
            <p className="text-[12px] text-white/50 leading-tight">
              Creada por <span className="text-white/85 font-semibold">Diego Ortega</span>
              <br />Creador de contenido de IA · @ortegoat
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20, rotate: 0 }} animate={{ opacity: 1, y: 0, rotate: 2 }} transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[200px] md:max-w-[290px]"
        >
                    <div className="relative rounded-[26px] bg-[#141414] border border-white/[0.06] p-2">
            <img src="/images/comunidad/skool.png" alt="The Grid en Skool" className="w-full rounded-[20px]" />
          </div>
        </motion.div>
      </section>

      {/* ── QUÉ INCLUYE (mosaico) ── */}
      <section id="incluye" className="scroll-mt-24 mt-20 md:mt-28">
        <motion.div {...reveal()} className="mb-6 md:mb-10">
          <p className="text-[11px] md:text-[12px] uppercase tracking-[0.18em] text-white/40">Qué incluye</p>
          <h2 className="mt-2 font-display text-[28px] md:text-[44px] font-bold tracking-tight leading-[1.05]">
            Todo lo que necesitas, <span className="text-white/45">gratis.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <motion.div {...reveal(0.05)} className="col-span-2 md:row-span-2 rounded-[26px] bg-[#141414] border border-white/[0.06] p-5 md:p-8 flex flex-col">
            <Icono d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 19.5V5a2 2 0 0 1 2-2h14v18H6.5A2.5 2.5 0 0 1 4 19.5z" />
            <h3 className="mt-5 font-display text-[22px] md:text-[30px] font-bold tracking-tight leading-none">3 cursos desde cero</h3>
            <p className="mt-2 text-[14px] text-white/55">Paso a paso, a tu ritmo.</p>
            <ol className="mt-6 md:mt-auto">
              {cursos.map((c, i) => (
                <li key={c} className="flex items-center gap-4 py-3.5 border-t border-white/[0.08]">
                  <span className="font-display text-[13px] text-white/35 w-6">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-[15px] md:text-[16px] font-medium">{c}</span>
                </li>
              ))}
            </ol>
          </motion.div>

          {extras.map((x, i) => (
            <motion.div
              key={x.t}
              {...reveal(0.08 + i * 0.04)}
              className={`rounded-[22px] bg-[#141414] border border-white/[0.06] p-4 md:p-6 flex flex-col ${x.ancho ? 'col-span-2' : ''}`}
            >
              <Icono d={x.icono} />
              <h3 className="mt-4 md:mt-auto pt-0 md:pt-8 font-display text-[16px] md:text-[19px] font-semibold tracking-tight leading-snug">{x.t}</h3>
              <p className="mt-1 text-[12px] md:text-[13px] text-white/50 leading-snug">{x.d}</p>
            </motion.div>
          ))}
        </div>

        <motion.div {...reveal()} className="mt-6 flex justify-center">
          <BotonUnirse />
        </motion.div>
      </section>

      {/* ── COMENTARIOS ── */}
      <section className="mt-16 md:mt-24">
        <motion.div {...reveal()} className="mb-6 md:mb-8">
          <p className="text-[11px] md:text-[12px] uppercase tracking-[0.18em] text-white/40">Comunidad real</p>
          <h2 className="mt-2 font-display text-[28px] md:text-[44px] font-bold tracking-tight leading-none">Lo que dicen los miembros</h2>
          <p className="mt-3 text-[14px] md:text-[16px] text-white/55">Comentarios reales de la comunidad en Skool.</p>
        </motion.div>
        <motion.div
          {...reveal()}
          className="rounded-[26px] bg-[#141414] border border-white/[0.06] p-3 md:p-4 h-[460px] md:h-[540px] overflow-hidden"
        >
          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-3 h-full overflow-hidden"
            style={{
              maskImage: 'linear-gradient(to bottom, transparent, #000 8%, #000 92%, transparent)',
              WebkitMaskImage: 'linear-gradient(to bottom, transparent, #000 8%, #000 92%, transparent)',
            }}
          >
            <Columna items={comentarios} />
            <Columna items={comentariosB} reverse className="hidden md:flex" />
          </div>
        </motion.div>
      </section>

      {/* ── CTA FINAL ── */}
      <motion.section
        {...reveal()}
        className="relative overflow-hidden mt-16 md:mt-24 mb-6 rounded-[28px] bg-[#141414] border border-white/[0.06] p-7 md:p-14 text-center"
      >
        <h2 className="relative font-display text-[28px] md:text-[44px] font-bold tracking-tight leading-[1.05]">¿Listo para aprender IA?</h2>
        <p className="relative mt-3 text-[14px] md:text-[16px] text-white/60 max-w-md mx-auto">
          Únete gratis a The Grid y aprende con más de 1,700 personas que ya usan IA.
        </p>
        <BotonUnirse className="relative mt-7" />
      </motion.section>
    </SiteShell>
  )
}
