import { motion } from 'framer-motion'
import SiteShell, { PageHeader } from '../components/SiteShell'
import { perfil } from '../data/perfil'
import { ArrowUpRight, Mail, Instagram } from '../components/Icons'

// Si hay correo en perfil.js se usa; si no, se manda a los DMs de Instagram.
const dm = 'https://ig.me/m/ortegoat'
const mail = (asunto) =>
  perfil.correo ? `mailto:${perfil.correo}?subject=${encodeURIComponent(asunto)}` : dm

const opciones = [
  {
    para: 'Para marcas',
    color: '#F07EA4',
    titulo: 'Colaboraciones',
    desc: '¿Tienes una herramienta o producto de IA? Hagamos contenido honesto para una audiencia que de verdad usa IA.',
    puntos: ['Reels y TikToks', 'Guías patrocinadas', 'Lanzamientos'],
    cta: perfil.correo ? 'Escríbeme por correo' : 'Escríbeme por Instagram',
    href: mail('Colaboración con ortegoat'),
  },
  {
    para: 'Para todos',
    color: '#7FA2FF',
    titulo: 'Proyectos',
    desc: '¿Estás construyendo algo interesante con IA? Mándamelo. Si me llama la atención, lo pruebo o hablamos.',
    puntos: ['Apps y herramientas', 'Ideas para contenido', 'Lo que quieras mostrarme'],
    cta: perfil.correo ? 'Mándamelo por correo' : 'Mándamelo por Instagram',
    href: mail('Proyecto para ortegoat'),
  },
]

export default function TrabajaConmigo() {
  const Icon = perfil.correo ? Mail : Instagram
  return (
    <SiteShell>
      <PageHeader eyebrow="Trabaja conmigo" title="Hagamos algo juntos.">
        Colabs con marcas o proyectos interesantes. Leo todo lo que me llega.
      </PageHeader>

      <div className="grid md:grid-cols-2 gap-4">
        {opciones.map((o, i) => (
          <motion.a
            key={o.titulo}
            href={o.href}
            target={perfil.correo ? undefined : '_blank'}
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 + i * 0.05 }}
            className="group relative overflow-hidden flex flex-col p-5 md:p-8 rounded-[26px] bg-[#141414] border border-white/[0.06] hover:bg-[#181818] transition-colors duration-300"
          >
            <span aria-hidden="true" className="pointer-events-none absolute -top-28 -right-20 w-80 h-80 rounded-full blur-3xl opacity-[0.18] group-hover:opacity-[0.28] transition-opacity duration-500" style={{ background: o.color }} />
            <span className="relative self-start inline-flex items-center gap-1.5 h-7 px-3 rounded-full text-[12px] font-semibold" style={{ background: `${o.color}22`, color: o.color }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: o.color }} />
              {o.para}
            </span>
            <h2 className="relative mt-4 font-display text-[28px] md:text-4xl font-semibold tracking-tight">{o.titulo}</h2>
            <p className="relative mt-2.5 text-[14px] md:text-[15px] text-white/60 leading-relaxed">{o.desc}</p>
            <ul className="relative mt-5 flex-1 grid gap-2">
              {o.puntos.map((p) => (
                <li key={p} className="flex items-center gap-2.5 text-[14px] text-white/75">
                  <span className="grid place-items-center w-5 h-5 rounded-full shrink-0" style={{ background: `${o.color}22`, color: o.color }}>
                    <svg viewBox="0 0 24 24" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7" /></svg>
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <span className="relative mt-6 inline-flex items-center justify-between h-12 px-5 rounded-full text-[#0a0a0a] text-[14px] font-semibold" style={{ background: o.color }}>
              <span className="inline-flex items-center gap-2"><Icon className="w-4 h-4" /> {o.cta}</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </motion.a>
        ))}
      </div>

      {perfil.correo && (
        <p className="mt-8 text-[14px] text-white/40">
          O escríbeme directo a <a href={`mailto:${perfil.correo}`} className="font-medium underline underline-offset-4" style={{ color: '#F5C25B' }}>{perfil.correo}</a>
        </p>
      )}
    </SiteShell>
  )
}
