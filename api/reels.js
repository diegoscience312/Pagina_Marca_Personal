// GET /api/reels → tus últimos reels de Instagram (portada, link, caption, fecha).
//
// Necesita la variable de entorno IG_ACCESS_TOKEN en Vercel: un token de larga
// duración de la "Instagram API with Instagram Login" (cuenta profesional).
// El token vive solo aquí en el servidor; nunca llega al navegador.
//
// La respuesta se guarda en el CDN 15 min, así que un reel nuevo aparece solo
// en la página como máximo 15 min después de subirlo.

const FIELDS = 'id,caption,media_type,media_product_type,thumbnail_url,media_url,permalink,timestamp'

export default async function handler(req, res) {
  const token = process.env.IG_ACCESS_TOKEN
  if (!token) {
    res.status(503).json({ error: 'IG_ACCESS_TOKEN no configurado' })
    return
  }

  try {
    const url = `https://graph.instagram.com/v22.0/me/media?fields=${FIELDS}&limit=24&access_token=${encodeURIComponent(token)}`
    const r = await fetch(url)
    if (!r.ok) {
      const detalle = await r.text()
      console.error('Instagram API error', r.status, detalle)
      res.status(502).json({ error: 'Instagram no respondió' })
      return
    }
    const { data = [] } = await r.json()

    const reels = data
      .filter((m) => m.media_type === 'VIDEO')
      .slice(0, 12)
      .map((m) => ({
        id: m.id,
        caption: m.caption ?? '',
        thumb: m.thumbnail_url ?? m.media_url ?? null,
        permalink: m.permalink,
        timestamp: m.timestamp,
      }))

    res.setHeader('Cache-Control', 'public, s-maxage=900, stale-while-revalidate=3600')
    res.status(200).json({ reels })
  } catch (err) {
    console.error('Error leyendo reels', err)
    res.status(500).json({ error: 'Error leyendo reels' })
  }
}
