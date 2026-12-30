import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SiteShell, { PageHeader } from '../components/SiteShell'
import { perfil } from '../data/perfil'
import { guias } from '../data/guias'
import { ArrowRight } from '../components/Icons'

// ── Edita tu historia aquí ──────────────────────────────────────────────────
const parrafos = [
  'Soy Diego, creador de contenido de inteligencia artificial. Me la paso probando herramientas de IA: las instalo, las rompo y me quedo con las que de verdad ahorran tiempo.',
  'Todo lo que aprendo lo convierto en reels y guías gratis para que tú no pierdas horas buscando. Si yo lo uso, te lo enseño.',
  'Estudié Ingeniería en Ciencia de Datos en el Tec de Monterrey, pero hoy me dedico de lleno a crear contenido.',
]

const datos = [
  { valor: `${guias.length}+`, label: 'guías gratis', color: '#F5C25B' },
  { valor: 'IA', label: 'contenido diario', color: '#F07EA4' },
  { valor: 'Tec', label: 'Ciencia de Datos', color: '#7FA2FF' },
]

const timeline = [
  { cuando: 'Hoy', que: 'Creo contenido de IA en Instagram y TikTok, y guías gratis.', color: '#E8835F' },
  { cuando: 'The Grid', que: 'Armé una comunidad gratis de creadores que usan IA.', color: '#4FD1A1' },
  { cuando: 'Tec de Monterrey', que: 'Ingeniería en Ciencia de Datos.', color: '#7FA2FF' },
]
// ────────────────────────────────────────────────────────────────────────────

export default function SobreMi() {
  return (
    <SiteShell>
      <PageHeader eyebrow="Sobre mí" title="La persona detrás de ortegoat." />

      <div className="grid md:grid-cols-[300px_1fr] gap-10 md:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="relative">
          <span aria-hidden="true" className="absolute -inset-6 rounded-full blur-3xl opacity-25" style={{ background: 'linear-gradient(135deg, #E8835F, #7FA2FF)' }} />
          <div className="relative aspect-[4/5] max-w-[300px] mx-auto md:max-w-none rounded-[28px] overflow-hidden border border-white/10 bg-[#d9d9d9]">
            <img src={perfil.foto} alt={perfil.nombre} className="w-full h-full object-cover object-top" />
          </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {datos.map((d) => (
              <div key={d.label} className="relative overflow-hidden rounded-2xl bg-[#141414] border border-white/[0.06] p-3">
                <span aria-hidden="true" className="pointer-events-none absolute -top-8 -right-8 w-20 h-20 rounded-full blur-2xl opacity-30" style={{ background: d.color }} />
                <p className="relative font-display text-lg font-bold leading-none" style={{ color: d.color }}>{d.valor}</p>
                <p className="relative mt-1.5 text-[11px] text-white/50 leading-tight">{d.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <div className="flex flex-col gap-4 md:gap-5 text-[16px] md:text-lg text-white/70 leading-relaxed">
            {parrafos.map((p, i) => <p key={i}>{p}</p>)}
          </div>

          <h2 className="mt-14 text-[12px] uppercase tracking-[0.16em] text-white/45">Mi camino</h2>
          <ol className="mt-4">
            {timeline.map((t) => (
              <li key={t.cuando} className="py-4 border-t border-white/[0.07] grid grid-cols-[120px_1fr] md:grid-cols-[170px_1fr] gap-4 text-[14px] md:text-base">
                <span className="font-display font-semibold flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ background: t.color, boxShadow: `0 0 12px ${t.color}` }} />
                  {t.cuando}
                </span>
                <span className="text-white/55">{t.que}</span>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/guias" className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-white text-[#0a0a0a] text-[14px] font-semibold hover:bg-white/90 transition-colors">
              Ver mis guías <ArrowRight />
            </Link>
            <Link to="/trabaja-conmigo" className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-white/15 hover:border-white/30 text-[14px] text-white/80 hover:text-white font-medium transition-colors">
              Trabaja conmigo
            </Link>
          </div>
        </motion.div>
      </div>
    </SiteShell>
  )
}
