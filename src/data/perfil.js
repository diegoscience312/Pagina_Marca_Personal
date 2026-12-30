// ───────────────────────────────────────────────────────────────────────────
// TU PERFIL — edita aquí y se actualiza en todo el sitio
// ───────────────────────────────────────────────────────────────────────────

export const perfil = {
  nombre: 'Diego Ortega',
  eyebrow: 'Creador de contenido de IA',
  saludo: 'hey, soy Diego.',
  bio: 'Pruebo herramientas de inteligencia artificial y te enseño las que de verdad sirven.',
  foto: '/images/diego-perfil.jpg',
  // Correo para proyectos y colabs. Mientras esté vacío, los botones
  // mandan a tus DMs de Instagram.
  correo: 'ortegoaat@gmail.com',
}

// Números que se muestran en el hero. Pon tus seguidores reales;
// los que dejes en null no se muestran.
export const stats = [
  { valor: '59K', label: 'seguidores en Instagram' },
  { valor: '5K', label: 'seguidores en TikTok' },
]

// Logos que aparecen en la banda animada y en la tarjeta "Mi AI stack".
// Si una herramienta no tiene "logo", se muestra su inicial.
// Para poner el logo real: guarda la imagen en public/images/ y pon la ruta.
export const logosHerramientas = [
  { nombre: 'ChatGPT', logo: '/images/chatgpt.png' },
  { nombre: 'Higgsfield', logo: '/images/Higgsfield.png' },
  { nombre: 'Claude Code', logo: '/images/claude.png' },
  { nombre: 'OpenClaw', logo: '/images/openclaw.png' },
  { nombre: 'Warp', logo: '/images/warp.png' },
  { nombre: 'Hostinger', logo: '/images/hostinger.png' },
  { nombre: 'Vercel', logo: '/images/vercel.png' },
]

export const redes = [
  { id: 'instagram', label: 'Instagram', handle: '@ortegoat', url: 'https://instagram.com/ortegoat' },
  { id: 'tiktok', label: 'TikTok', handle: '@ortegoat8', url: 'https://tiktok.com/@ortegoat8' },
  { id: 'linkedin', label: 'LinkedIn', handle: 'Diego Ortega', url: 'https://www.linkedin.com/in/diego-ortega-castellanos-436b2b210/' },
]

// Links del menú superior
export const navLinks = [
  { to: '/', label: 'Inicio' },
  { to: '/guias', label: 'Guías' },
  { to: '/stack', label: 'Mi AI stack' },
  { to: '/sobre-mi', label: 'Sobre mí' },
  { to: '/trabaja-conmigo', label: 'Trabaja conmigo' },
  { to: '/comunidad', label: 'Comunidad' },
]
