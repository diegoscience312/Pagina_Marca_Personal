import { useEffect, useMemo, useState, Suspense, lazy } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import SiteShell, { PageHeader } from '../components/SiteShell'
import { ArrowUpRight } from '../components/Icons'
import { guias, categorias, masVistas } from '../data/guias'

// El visor (react-pdf) se descarga solo cuando se abre una guía
const PdfViewer = lazy(() => import('../components/PdfViewer'))

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: 'easeOut' },
})

// Un color por categoría (tonos suaves)
const colorCat = {
  'Claude Code': '#E8835F',
  Contenido: '#F07EA4',
  Negocio: '#4FD1A1',
  'Diseño & Web': '#7FA2FF',
  Recursos: '#F5C25B',
}
const colorDe = (cat) => colorCat[cat] ?? '#ffffff'

function formatFecha(fecha) {
  try {
    return new Date(fecha + 'T00:00:00').toLocaleDateString('es-MX', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  } catch {
    return ''
  }
}


// Ícono por categoría (trazo simple)
function IconoCat({ cat, className = 'w-7 h-7' }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }
  const paths = {
    'Claude Code': <><path d="M8 8l-4 4 4 4" /><path d="M16 8l4 4-4 4" /><path d="M13.5 5l-3 14" /></>,
    Contenido: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M10 9.5v5l4.5-2.5z" /></>,
    Negocio: <><path d="M4 18l5-6 4 3 7-8" /><path d="M15 7h5v5" /></>,
    'Diseño & Web': <><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" /></>,
    Recursos: <><path d="M21 8l-9-5-9 5 9 5 9-5z" /><path d="M3 8v8l9 5 9-5V8" /><path d="M12 13v8" /></>,
  }
  return <svg viewBox="0 0 24 24" className={className} {...p}>{paths[cat] ?? paths.Recursos}</svg>
}

// Logo de la herramienta de la que trata la guía (por palabras del título)
const logosGuia = [
  [/claude|fable|opus|sonnet/i, '/images/claude.png'],
  [/chatgpt|openai/i, '/images/chatgpt.png'],
  [/higgsfield/i, '/images/Higgsfield.png'],
  [/capcut/i, '/images/capcut.png'],
  [/n8n/i, '/images/n8n.png'],
  [/manychat/i, '/images/manychat.png'],
  [/openclaw/i, '/images/openclaw.png'],
  [/warp/i, '/images/warp.png'],
  [/hostinger/i, '/images/hostinger.png'],
  [/antigravity/i, '/images/antigravity.png'],
]
const logoDe = (g) => logosGuia.find(([re]) => re.test(g.titulo) || re.test(g.id))?.[1] ?? null

function IconoGuia({ g, className = 'w-12 h-12 md:w-14 md:h-14' }) {
  const logo = logoDe(g)
  const c = colorDe(g.categoria)
  return logo ? (
    <img src={logo} alt="" className={`${className} shrink-0 rounded-[14px] object-cover bg-white ring-1 ring-white/10`} />
  ) : (
    <span className={`${className} shrink-0 grid place-items-center rounded-[14px] ring-1 ring-white/10`} style={{ background: `${c}24`, color: c }}>
      <IconoCat cat={g.categoria} className="w-6 h-6" />
    </span>
  )
}

// Renglón estilo App Store
function GuiaRenglon({ g, onClick, ultimo }) {
  const c = colorDe(g.categoria)
  return (
    <button type="button" onClick={onClick} className="group w-full flex items-center gap-3.5 py-2.5 text-left cursor-pointer">
      <span className="relative shrink-0">
        <IconoGuia g={g} />
        {masVistas.includes(g.id) && (
          <span title="De las más vistas" className="absolute -top-1.5 -right-1.5 grid place-items-center w-5 h-5 rounded-full bg-[#F5C25B] text-black ring-2 ring-[#0a0a0a]">
            <svg viewBox="0 0 24 24" className="w-3 h-3" fill="currentColor"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z" /></svg>
          </span>
        )}
      </span>
      <span className={`flex-1 min-w-0 flex items-center gap-3 self-stretch py-1.5 ${ultimo ? '' : 'border-b border-white/[0.08]'}`}>
        <span className="flex-1 min-w-0">
          <span className="block text-[14px] md:text-[15px] font-semibold leading-snug line-clamp-2 group-hover:text-white/80 transition-colors">{g.titulo}</span>
          <span className="mt-0.5 flex items-center gap-1.5 text-[12px] text-white/45">
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: c }} />
            {g.categoria} · {g.archivo ? 'PDF' : 'Link'}
          </span>
        </span>
        <span className="shrink-0 h-7 md:h-8 px-3.5 md:px-4 rounded-full bg-white/[0.1] text-[12px] md:text-[13px] font-bold text-white group-hover:bg-white group-hover:text-black transition-colors inline-flex items-center">
          Abrir
        </span>
      </span>
    </button>
  )
}

// Una fila que se desliza de lado (estilo Netflix)
function Fila({ titulo, color, total, lista, onVerTodas, abrirGuia, delay = 0 }) {
  return (
    <motion.section {...fadeUp(delay)} className="mt-9 first:mt-0 pt-6 border-t border-white/[0.08] first:border-0 first:pt-0">
      <div className="flex items-end justify-between gap-4 mb-4">
        <h2 className="flex items-center gap-2.5 font-display text-[19px] md:text-[26px] font-semibold tracking-tight">
          {color && <span className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />}
          {titulo}
          {total != null && <span className="text-[14px] font-normal text-white/35">{total}</span>}
        </h2>
        {onVerTodas && (
          <button onClick={onVerTodas} className="shrink-0 text-[13px] font-medium text-white/55 hover:text-white cursor-pointer" style={color ? { color } : undefined}>
            Ver todas →
          </button>
        )}
      </div>
      <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 scroll-px-4 md:mx-0 md:px-0 pb-2" style={{ scrollbarWidth: 'none' }}>
        {Array.from({ length: Math.ceil(lista.length / 3) }, (_, col) => lista.slice(col * 3, col * 3 + 3)).map((grupo, col) => (
          <div key={col} className="snap-start shrink-0 w-[84vw] max-w-[360px] md:w-[360px]">
            {grupo.map((g, i) => (
              <GuiaRenglon key={g.id} g={g} onClick={() => abrirGuia(g)} ultimo={i === grupo.length - 1} />
            ))}
          </div>
        ))}
      </div>
    </motion.section>
  )
}

export default function Guias({ filas = true, base = '/guias' }) {
  const { guiaId } = useParams()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [categoria, setCategoria] = useState('Todas')
  const [orden, setOrden] = useState('recientes') // 'recientes' | 'az'

  // La guía abierta se deriva de la URL (/guias/<id>), así el link es compartible.
  const guiaAbierta = useMemo(
    () => (guiaId ? guias.find((g) => g.id === guiaId) ?? null : null),
    [guiaId],
  )

  // Si la URL trae un id que no existe, regresa al listado.
  useEffect(() => {
    if (guiaId && !guiaAbierta) navigate(base, { replace: true })
  }, [guiaId, guiaAbierta, navigate, base])

  const abrirGuia = (g) => {
    if (g.archivo) navigate(`${base}/${g.id}`)
    else if (g.url) window.open(g.url, '_blank', 'noopener,noreferrer')
  }

  const resultados = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/[.,;:!?…]+$/u, '').trimEnd()
    let lista = guias.filter((g) => {
      const matchCat = categoria === 'Todas' || g.categoria === categoria
      const matchQuery =
        !q ||
        g.titulo.toLowerCase().includes(q) ||
        g.id.toLowerCase().includes(q) ||
        g.descripcion.toLowerCase().includes(q) ||
        g.categoria.toLowerCase().includes(q)
      return matchCat && matchQuery
    })

    lista = [...lista].sort((a, b) => {
      // Las más vistas (⭐) primero
      const va = masVistas.includes(a.id), vb = masVistas.includes(b.id)
      if (va !== vb) return va ? -1 : 1
      if (orden === 'az') return a.titulo.localeCompare(b.titulo, 'es')
      return new Date(b.fecha) - new Date(a.fecha)
    })

    return lista
  }, [query, categoria, orden])

  const filtros = ['Todas', ...categorias]
  const verFilas = filas && categoria === 'Todas' && !query.trim()
  const porFecha = useMemo(() => [...guias].sort((a, b) => new Date(b.fecha) - new Date(a.fecha)), [])
  const verCategoria = (cat) => {
    setCategoria(cat)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <SiteShell>
      <PageHeader title="📚 Guías gratis">
        Busca la del reel que viste o explora por tema.
      </PageHeader>

      {/* Buscador */}
      <motion.div {...fadeUp(0.1)} className="relative">
        <svg
          className="absolute left-5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-white/35 pointer-events-none"
          viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar guía por nombre o tema…"
          className="w-full h-12 md:h-14 rounded-full bg-[#141414] border border-white/[0.08] pr-5 text-[15px] text-white placeholder-white/30 outline-none focus:border-white/25 transition-colors"
          style={{ paddingLeft: '3.25rem' }}
        />
      </motion.div>

      {/* Filtros + orden */}
      <motion.div {...fadeUp(0.15)} className="mt-4 mb-8 flex flex-col md:flex-row md:items-center gap-3 md:justify-between">
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 md:mx-0 md:px-0 hide-scrollbar" style={{ scrollbarWidth: 'none' }}>
          {filtros.map((cat) => {
            const active = categoria === cat
            const c = cat === 'Todas' ? '#ffffff' : colorDe(cat)
            return (
              <button
                key={cat}
                onClick={() => setCategoria(cat)}
                className={`flex-shrink-0 inline-flex items-center gap-2 h-9 px-4 rounded-full text-[13px] font-medium border transition-colors cursor-pointer ${
                  active ? 'text-white' : 'border-white/10 text-white/60 hover:text-white'
                }`}
                style={active ? { background: `${c}26`, borderColor: `${c}80`, color: cat === 'Todas' ? '#fff' : c } : undefined}
              >
                {cat !== 'Todas' && <span className="w-1.5 h-1.5 rounded-full" style={{ background: c }} />}
                {cat}
              </button>
            )
          })}
        </div>

        <div className={`${verFilas ? 'hidden' : 'flex'} items-center gap-1 shrink-0 p-1 rounded-full border border-white/10 self-start`}>
          {[
            { key: 'recientes', label: 'Recientes' },
            { key: 'az', label: 'A–Z' },
          ].map((o) => {
            const active = orden === o.key
            return (
              <button
                key={o.key}
                onClick={() => setOrden(o.key)}
                className={`h-7 px-3.5 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${
                  active ? 'bg-white/[0.1] text-white' : 'text-white/45 hover:text-white'
                }`}
              >
                {o.label}
              </button>
            )
          })}
        </div>
      </motion.div>

      {/* Resultados */}
      {verFilas ? (
        <div>
          <Fila titulo="Lo más nuevo" lista={porFecha.slice(0, 10)} abrirGuia={abrirGuia} delay={0.2} />
          <Fila titulo="Las más vistas" lista={masVistas.map((id) => guias.find((g) => g.id === id)).filter(Boolean)} abrirGuia={abrirGuia} delay={0.25} />
          {categorias.map((cat, i) => {
            const lista = porFecha.filter((g) => g.categoria === cat)
            if (!lista.length) return null
            return (
              <Fila
                key={cat}
                titulo={cat}
                color={colorDe(cat)}
                total={lista.length}
                lista={lista.slice(0, 10)}
                onVerTodas={() => verCategoria(cat)}
                abrirGuia={abrirGuia}
                delay={0.3 + i * 0.03}
              />
            )
          })}
        </div>
      ) : resultados.length === 0 ? (
        <p className="text-center text-white/40 text-[15px] py-16">
          No encontré guías con ese filtro. Prueba otra palabra.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8">
          {resultados.map((g) => (
            <GuiaRenglon key={g.id} g={g} onClick={() => abrirGuia(g)} />
          ))}
        </div>
      )}

      <p className={`${verFilas ? 'hidden' : ''} text-center text-[13px] text-white/30 mt-10 mb-6`}>
        {resultados.length} {resultados.length === 1 ? 'guía' : 'guías'}
      </p>

      {/* Visor de PDF dentro de la página (carga diferida) */}
      {guiaAbierta && (
        <Suspense fallback={null}>
          <PdfViewer guia={guiaAbierta} onClose={() => navigate(base)} />
        </Suspense>
      )}
    </SiteShell>
  )
}
