import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SiteShell, { SocialIcons } from './components/SiteShell'
import { perfil, stats, logosHerramientas, redes } from './data/perfil'
import { guias } from './data/guias'
import { stack } from './data/stack'
import { useReels } from './data/useReels'
import { ArrowRight, ArrowUpRight, Instagram } from './components/Icons'

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
})

const porFecha = [...guias].sort((a, b) => new Date(b.fecha) - new Date(a.fecha))
const totalHerramientas = stack.reduce((n, c) => n + c.herramientas.length, 0)
const instagram = redes.find((r) => r.id === 'instagram')
const heroStats = [...stats.filter((s) => s.valor), { valor: `${guias.length}`, label: 'guías gratis' }]

/* ───────────────────────── piezas ───────────────────────── */

// Logo de herramienta; si no hay imagen, muestra la inicial.
function ToolLogo({ t, className }) {
  return t.logo ? (
    <img src={t.logo} alt={t.nombre} className={`object-cover bg-white ${className}`} />
  ) : (
    <span
      className={`grid place-items-center font-display font-bold text-white ${className}`}
      style={{ background: t.color ?? '#222' }}
    >
      {t.nombre[0]}
    </span>
  )
}

function LogoMarquee() {
  // Se repite la lista para que el loop sea continuo
  const fila = [...logosHerramientas, ...logosHerramientas, ...logosHerramientas, ...logosHerramientas]
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div className="marquee flex w-max gap-3">
        {fila.map((t, i) => (
          <div key={i} className="flex items-center gap-2.5 h-12 md:h-14 pl-1.5 md:pl-2 pr-4 md:pr-5 rounded-full bg-[#141414] border border-white/[0.06]">
            <ToolLogo t={t} className="w-9 h-9 md:w-10 md:h-10 rounded-full text-base" />
            <span className="text-[14px] md:text-[15px] font-medium text-white/80 whitespace-nowrap">{t.nombre}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ReelCard({ r, nuevo }) {
  const contenido = (
    <>
      <img src={r.thumb} alt={r.titulo} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/5 to-transparent" />
      {nuevo && (
        <span className="absolute top-3 left-3 px-2.5 h-6 inline-flex items-center rounded-full bg-white text-black text-[11px] font-bold">Nuevo</span>
      )}
      <div className="absolute bottom-0 inset-x-0 p-3.5">
        <p className="text-[14px] font-semibold leading-snug line-clamp-2">{r.titulo}</p>
        <span className="mt-1.5 inline-flex items-center gap-1 text-[12px] font-medium text-white/70 group-hover:text-white">
          {r.guiaId ? 'Abrir la guía' : 'Ver en Instagram'} <ArrowRight className="w-3 h-3" />
        </span>
      </div>
    </>
  )
  const cls = 'group relative shrink-0 w-[140px] md:w-[200px] aspect-[9/16] rounded-[18px] overflow-hidden snap-start bg-[#141414]'
  return r.guiaId ? (
    <Link to={`/guias/${r.guiaId}`} className={cls}>{contenido}</Link>
  ) : (
    <a href={r.href} target="_blank" rel="noopener noreferrer" className={cls}>{contenido}</a>
  )
}

// Tarjeta base: superficie sólida, sin brillos.
function Card({ to, className = '', children, delay }) {
  return (
    <motion.div {...fade(delay)} className={className}>
      <Link
        to={to}
        className="group relative flex flex-col h-full rounded-[24px] bg-[#141414] border border-white/[0.06] hover:bg-[#181818] overflow-hidden transition-colors duration-300"
      >
        {children}
      </Link>
    </motion.div>
  )
}

function CardHead({ title, desc, extra }) {
  return (
    <div className="relative p-5 md:p-7 flex items-start justify-between gap-4">
      <div>
        <h3 className="font-display text-[21px] md:text-[28px] font-semibold tracking-tight leading-none">{title}</h3>
        <p className="mt-2 text-[14px] md:text-[15px] text-white/50 leading-relaxed max-w-sm">{desc}</p>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        {extra && <span className="text-[13px] text-white/40">{extra}</span>}
        <span className="grid place-items-center w-9 h-9 rounded-full border border-white/10 text-white/50 group-hover:bg-white group-hover:text-black group-hover:border-white transition-colors">
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>
    </div>
  )
}

// Apps en abanico: se abren al pasar el cursor
function StackVisual() {
  const logos = logosHerramientas.slice(0, 6)
  const mid = (logos.length - 1) / 2
  return (
    <div className="relative flex-1 min-h-[120px] md:min-h-[170px] flex items-center justify-center">
      {logos.map((t, i) => {
        const off = i - mid
        return (
          <div
            key={t.nombre}
            className="absolute w-[60px] h-[60px] md:w-[84px] md:h-[84px] rounded-[18px] md:rounded-[22px] overflow-hidden shadow-[0_14px_30px_-10px_rgba(0,0,0,0.9)] ring-1 ring-white/10 transition-transform duration-500 ease-out [transform:translateX(var(--x))_rotate(var(--r))] group-hover:[transform:translateX(var(--xh))_rotate(var(--rh))_translateY(var(--yh))]"
            style={{
              '--x': `${off * 30}px`,
              '--r': `${off * 7}deg`,
              '--xh': `${off * (typeof window !== 'undefined' && window.innerWidth < 768 ? 56 : 92)}px`,
              '--rh': '0deg',
              '--yh': '-6px',
              zIndex: 10 - Math.abs(Math.round(off * 2)),
            }}
          >
            <ToolLogo t={t} className="w-full h-full text-3xl" />
          </div>
        )
      })}
    </div>
  )
}

// Guías como hojas de papel que se abren al pasar el cursor
function GuiasVisual() {
  const docs = porFecha.slice(0, 3)
  return (
    <div className="relative flex-1 min-h-[170px] md:min-h-[200px] flex items-end justify-center overflow-hidden">
      {docs.map((g, i) => {
        const off = i - 1
        return (
          <div
            key={g.id}
            className="absolute bottom-[-56px] w-[150px] h-[200px] rounded-xl bg-[#f3f1ec] text-[#111] p-4 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.9)] transition-transform duration-500 ease-out [transform:translateX(var(--x))_rotate(var(--r))] group-hover:[transform:translateX(var(--xh))_rotate(var(--rh))_translateY(-18px)]"
            style={{
              '--x': `${off * 26}px`,
              '--r': `${off * 6}deg`,
              '--xh': `${off * 84}px`,
              '--rh': `${off * 10}deg`,
              zIndex: i === 0 ? 3 : 2 - Math.abs(off),
            }}
          >
            <span className="text-[9px] font-bold uppercase tracking-wider text-black/45">Guía · PDF</span>
            <p className="mt-2 font-display text-[14px] leading-tight font-bold line-clamp-4">{g.titulo}</p>
            <div className="mt-3 space-y-1.5">
              <div className="h-1 rounded bg-black/10 w-full" />
              <div className="h-1 rounded bg-black/10 w-4/5" />
              <div className="h-1 rounded bg-black/10 w-3/5" />
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ───────────────────────── página ───────────────────────── */

export default function App() {
  const reels = useReels()

  return (
    <SiteShell>
      {/* ── HERO ── */}
      <section className="pt-7 md:pt-20 pb-8 md:pb-16 grid md:grid-cols-[1fr_auto] gap-8 md:gap-16 items-center">
        <div className="order-2 md:order-1">
          <motion.h1
            {...fade(0.05)}
            className="font-display text-[36px] leading-[0.98] sm:text-[64px] md:text-[84px] font-bold tracking-[-0.035em]"
          >
            {perfil.saludo}
          </motion.h1>
          <motion.p {...fade(0.1)} className="mt-3 md:mt-5 text-[16px] md:text-xl text-white/55 max-w-xl leading-relaxed text-pretty">
            {perfil.bio}
          </motion.p>

          <motion.div {...fade(0.13)} className="mt-5 md:mt-7 flex gap-7 md:gap-10">
            {heroStats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-[26px] md:text-4xl font-bold tracking-tight">{s.valor}</p>
                <p className="text-[12px] md:text-[13px] text-white/45 mt-0.5 leading-tight">{s.label}</p>
              </div>
            ))}
          </motion.div>

          <motion.div {...fade(0.16)} className="mt-6 md:mt-8 flex flex-wrap items-center gap-2.5 md:gap-3">
            <a
              href={instagram?.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-11 md:h-12 px-5 md:px-6 rounded-full bg-white text-black text-[14px] md:text-[15px] font-semibold hover:bg-white/90 transition-colors"
            >
              <Instagram /> Sígueme en Instagram
            </a>
            <Link
              to="/guias"
              className="inline-flex items-center gap-2 h-11 md:h-12 px-5 md:px-6 rounded-full border border-white/15 hover:border-white/40 text-[14px] md:text-[15px] font-medium transition-colors"
            >
              Guías gratis <ArrowRight />
            </Link>
            <SocialIcons />
          </motion.div>
        </div>

        <motion.div {...fade(0)} className="order-1 md:order-2 flex flex-row items-center gap-4 text-left md:block md:text-center">
          <img
            src={perfil.foto}
            alt={perfil.nombre}
            className="w-[158px] h-[158px] md:w-[300px] md:h-[300px] rounded-full object-cover object-[50%_20%] bg-[#ddd] ring-1 ring-white/15 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)]"
          />
          <div className="md:hidden min-w-0">
            <p className="font-display text-[20px] font-semibold">{perfil.nombre}</p>
            <p className="text-[13px] text-white/50 leading-snug">{instagram?.handle} · {perfil.eyebrow}</p>
          </div>
          <p className="hidden md:block mt-5 text-center text-[14px] text-white/45">
            <span className="text-white font-medium">{perfil.nombre}</span> · {instagram?.handle}
          </p>
        </motion.div>
      </section>

      {/* ── HERRAMIENTAS ── */}
      <motion.section {...fade(0.2)} className="-mx-4 md:-mx-6">
        <p className="px-4 md:px-6 text-[14px] text-white/45 mb-4">Las herramientas que uso todos los días</p>
        <LogoMarquee />
      </motion.section>

      {/* ── MIS ÚLTIMOS REELS ── */}
      {reels.length > 0 && (
        <motion.section {...fade(0.25)} className="mt-12 md:mt-20">
          <div className="flex items-end justify-between gap-4 mb-5">
            <div>
              <h2 className="font-display text-[26px] md:text-4xl font-bold tracking-tight">¿Viste un reel?</h2>
              <p className="text-[14px] md:text-[15px] text-white/50 mt-1">Toca el video y te lleva directo a su guía.</p>
            </div>
            <Link to="/guias" className="hidden sm:inline-flex items-center gap-1.5 text-[14px] text-white/55 hover:text-white shrink-0">
              Todas las guías <ArrowRight />
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 pb-2" style={{ scrollbarWidth: 'none' }}>
            {reels.map((r, i) => <ReelCard key={r.id} r={r} nuevo={i === 0} />)}
            <a
              href={instagram?.url}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 w-[140px] md:w-[200px] aspect-[9/16] rounded-[18px] snap-start bg-[#141414] border border-white/[0.06] hover:bg-[#181818] flex flex-col items-center justify-center gap-3 text-center p-4 transition-colors"
            >
              <span className="grid place-items-center w-12 h-12 rounded-full bg-white text-black"><Instagram /></span>
              <span className="text-[15px] font-semibold">Más en Instagram</span>
              <span className="text-[13px] text-white/45">{instagram?.handle}</span>
            </a>
          </div>
        </motion.section>
      )}

      {/* ── TARJETAS ── */}
      <section className="mt-12 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-3 md:auto-rows-[minmax(280px,auto)]">
        <Card to="/stack" className="md:col-span-2" delay={0.3}>
          <CardHead
            title="Mi AI stack"
            desc="Las herramientas que uso y cómo las uso."
            extra={totalHerramientas > 0 ? `${totalHerramientas} apps` : 'Pronto'}
          />
          <StackVisual />
          <div className="h-5 md:h-8" />
        </Card>

        <Card to="/sobre-mi" className="md:row-span-2" delay={0.35}>
          <div className="relative flex-1 min-h-[260px] md:min-h-[320px] bg-[#d9d9d9]">
            <img src={perfil.foto} alt={perfil.nombre} className="absolute inset-0 w-full h-full object-cover object-top" />
          </div>
          <CardHead title="Sobre mí" desc="Quién soy y por qué hago esto." />
        </Card>

        <Card to="/guias" delay={0.4}>
          <div className="relative p-5 md:p-7 flex items-start justify-between">
            <div>
              <p className="font-display text-[52px] md:text-7xl font-bold tracking-tight leading-none">{guias.length}</p>
              <p className="mt-2 text-[15px] text-white/50">guías gratis</p>
            </div>
            <span className="grid place-items-center w-9 h-9 rounded-full border border-white/10 text-white/50 group-hover:bg-white group-hover:text-black group-hover:border-white transition-colors">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>
          <GuiasVisual />
        </Card>

        <motion.div {...fade(0.45)} className="rounded-[24px] bg-[#141414] border border-white/[0.06] p-5 md:p-7 flex flex-col">
          <h3 className="font-display text-[21px] md:text-[28px] font-semibold tracking-tight leading-none">Trabaja conmigo</h3>
          <ul className="mt-auto pt-6">
            {[
              { t: 'Colaboraciones', d: 'Para marcas y herramientas de IA', href: '/trabaja-conmigo' },
              { t: 'Proyectos', d: '¿Tienes algo interesante? Cuéntame', href: '/trabaja-conmigo' },
            ].map((x) => {
              const inner = (
                <>
                  <span>
                    <span className="block text-[15px] md:text-[16px] font-semibold">{x.t}</span>
                    <span className="block text-[13px] text-white/45">{x.d}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-white/35 group-hover/row:text-white group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5 transition-all" />
                </>
              )
              const cls = 'group/row flex items-center justify-between py-3 border-t border-white/[0.07]'
              return (
                <li key={x.t}>
                  {x.ext ? (
                    <a href={x.href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
                  ) : (
                    <Link to={x.href} className={cls}>{inner}</Link>
                  )}
                </li>
              )
            })}
          </ul>
        </motion.div>
      </section>

      {/* ── NEWSLETTER + COMUNIDAD ── */}
      <motion.section {...fade(0.5)} className="mt-16">
        <Link to="/comunidad" className="group flex items-center justify-between gap-6 py-7 border-t border-white/[0.07]">
          <div>
            <h3 className="font-display text-[19px] md:text-2xl font-semibold tracking-tight">The Grid</h3>
            <p className="text-[15px] text-white/50 mt-1">Comunidad gratis de creadores y emprendedores que usan IA.</p>
          </div>
          <ArrowUpRight className="w-6 h-6 shrink-0 text-white/30 group-hover:text-white transition-colors" />
        </Link>
        <div className="flex items-center justify-between gap-6 py-7 border-t border-white/[0.07]">
          <div>
            <h3 className="font-display text-xl md:text-2xl font-semibold tracking-tight">
              Newsletter <span className="text-white/35 font-normal text-base align-middle">· pronto</span>
            </h3>
            <p className="text-[15px] text-white/50 mt-1">Una herramienta de IA a la semana, que sí probé.</p>
          </div>
        </div>
      </motion.section>
    </SiteShell>
  )
}
