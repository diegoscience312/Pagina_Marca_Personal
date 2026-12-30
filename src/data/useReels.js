import { useEffect, useState } from 'react'
import { guias } from './guias'

// ───────────────────────────────────────────────────────────────────────────
// Reels del home.
//
// 1) Intenta leer tus reels reales de Instagram desde /api/reels.
// 2) Cada reel se conecta con su guía así (lo primero que coincida):
//      - guía con  reel: { ig: 'https://www.instagram.com/reel/ABC123/' }
//        (o solo el código 'ABC123')
//      - guía con  reel: { clave: 'ULTRON' }  y esa palabra está en el caption
//    Si ninguna guía coincide, el reel abre en Instagram.
// 3) Si la API no está configurada (o falla), usa los reels con portada
//    que ya tienes en guias.js.
// ───────────────────────────────────────────────────────────────────────────

const shortcode = (s = '') => s.match(/\/(?:reel|p|tv)\/([^/?#]+)/)?.[1] ?? s.replace(/\W/g, '')

function guiaPara(reel) {
  const code = shortcode(reel.permalink)
  const caption = (reel.caption || '').toLowerCase()
  return (
    guias.find((g) => g.reel?.ig && shortcode(g.reel.ig) === code) ??
    guias.find((g) => g.reel?.clave && caption.includes(g.reel.clave.toLowerCase())) ??
    null
  )
}

function tituloDeCaption(caption = '') {
  const linea = caption.split('\n').map((l) => l.trim()).find(Boolean) ?? ''
  return linea.length > 60 ? linea.slice(0, 57).trimEnd() + '…' : linea
}

// Respaldo: reels guardados a mano en guias.js
const respaldo = [...guias]
  .filter((g) => g.reel?.thumb)
  .sort((a, b) => new Date(b.fecha) - new Date(a.fecha))
  .map((g) => ({
    id: g.id,
    titulo: g.reel.titulo ?? g.titulo,
    thumb: g.reel.thumb,
    guiaId: g.id,
    href: g.reel.ig ?? null,
  }))

export function useReels() {
  const [reels, setReels] = useState(respaldo)

  useEffect(() => {
    let vivo = true
    fetch('/api/reels')
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(({ reels: ig }) => {
        if (!vivo || !Array.isArray(ig) || ig.length === 0) return
        setReels(
          ig
            .filter((r) => r.thumb)
            .map((r) => {
              const g = guiaPara(r)
              return {
                id: r.id,
                titulo: g?.reel?.titulo ?? g?.titulo ?? tituloDeCaption(r.caption),
                thumb: r.thumb,
                guiaId: g?.id ?? null,
                href: r.permalink,
              }
            }),
        )
      })
      .catch(() => {}) // sin API → se queda el respaldo
    return () => {
      vivo = false
    }
  }, [])

  return reels
}
