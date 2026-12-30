// ───────────────────────────────────────────────────────────────────────────
// MI AI STACK
// ───────────────────────────────────────────────────────────────────────────
// Cada categoría tiene una lista de herramientas. Para agregar una, copia
// este bloque dentro de "herramientas" de la categoría que toque:
//
//   {
//     nombre: 'Claude',
//     para: 'Lo uso para escribir guiones y programar con Claude Code.',
//     precio: 'Freemium',          // 'Gratis' | 'Freemium' | 'De pago'
//     url: 'https://claude.ai',    // tu link de afiliado si tienes
//     logo: '/images/claude.png',  // opcional, imagen en /public
//     favorita: true,              // opcional, la marca como favorita
//     color: '#E8835F',            // color de acento de su tarjeta
//     uso: 'Cómo lo uso yo…',
//     porque: 'Por qué lo recomiendo…',
//     ideal: 'Para quién es…',
//   },
//
// Las categorías sin herramientas no se muestran.
// "noRecomiendo" es la lista de las que probaste y no te convencieron.
// ───────────────────────────────────────────────────────────────────────────

export const stack = [
  {
    categoria: 'Programar y crear con IA',
    herramientas: [
      {
        nombre: 'Claude Code',
        para: 'Mi herramienta principal para crear páginas, apps y automatizaciones.',
        precio: 'De pago',
        url: 'https://claude.com/claude-code',
        logo: '/images/claude.png',
        color: '#E8835F',
        favorita: true,
        uso: 'Lo abro todos los días. Con él hice esta página, mis automatizaciones y casi todas mis guías. Le explico en español lo que quiero y lo construye conmigo.',
        porque: 'Es lo más cercano a tener un programador al lado. No necesitas saber programar para sacarle provecho.',
        ideal: 'Creadores y emprendedores que quieren hacer páginas, apps o automatizar tareas.',
      },
      {
        nombre: 'Warp',
        para: 'La terminal que uso todos los días, con IA integrada.',
        precio: 'Freemium',
        url: 'https://www.warp.dev',
        logo: '/images/warp.png',
        color: '#9FB4FF',
        uso: 'Es mi terminal: ahí corro Claude Code y todos mis comandos.',
        porque: 'Se ve limpia, autocompleta comandos y si algo falla te explica el error con IA.',
        ideal: 'Si vas a usar Claude Code y la pantalla negra de la terminal te intimida.',
      },
    ],
  },
  {
    categoria: 'Asistentes',
    herramientas: [
      {
        nombre: 'ChatGPT',
        para: 'Para preguntas rápidas e ideas para contenido.',
        precio: 'Freemium',
        url: 'https://chatgpt.com',
        logo: '/images/chatgpt.png',
        color: '#4FD1A1',
        uso: 'Para preguntas rápidas, lluvia de ideas para mis videos y revisar textos.',
        porque: 'Es el más fácil para empezar y su versión gratis ya resuelve muchísimo.',
        ideal: 'Si apenas estás empezando con la IA.',
      },
      {
        nombre: 'OpenClaw',
        para: 'Mi asistente personal de IA que hace tareas por mí.',
        precio: 'Gratis',
        url: 'https://openclaw.ai',
        logo: '/images/openclaw.png',
        color: '#F07E7E',
        uso: 'Es mi asistente personal: le escribo por chat y hace tareas por mí.',
        porque: 'Es gratis y open source, y no solo contesta: hace cosas.',
        ideal: 'Si quieres un asistente que trabaje por ti, no solo que platique.',
      },
    ],
  },
  {
    categoria: 'Imagen y video',
    herramientas: [
      {
        nombre: 'Higgsfield',
        para: 'Para generar imágenes y videos con IA para mis reels.',
        precio: 'Freemium',
        url: 'https://higgsfield.ai',
        logo: '/images/Higgsfield.png',
        color: '#B5E853',
        favorita: true,
        uso: 'Genero imágenes y videos con IA para mis reels y portadas.',
        porque: 'Junta los mejores modelos de imagen y video en un solo lugar.',
        ideal: 'Creadores de contenido que quieren visuales que llamen la atención.',
      },
    ],
  },
  {
    categoria: 'Páginas web',
    herramientas: [
      {
        nombre: 'Vercel',
        para: 'Donde publico mis páginas, incluida esta.',
        precio: 'Freemium',
        url: 'https://vercel.com',
        logo: '/images/vercel.png',
        color: '#E5E7EB',
        uso: 'Ahí publico mis páginas, incluida esta. Subo el código y en segundos ya está en internet.',
        porque: 'Su plan gratis alcanza de sobra para páginas personales y es rapidísimo.',
        ideal: 'Si haces páginas con Claude Code y quieres publicarlas gratis.',
      },
      {
        nombre: 'Hostinger',
        para: 'Donde compro dominios y hosting para mis páginas.',
        precio: 'De pago',
        url: 'https://www.hostinger.com',
        logo: '/images/hostinger.png',
        color: '#8B7BFF',
        uso: 'Ahí compro dominios y hosting para las páginas que hago.',
        porque: 'Es barato, fácil de usar y tiene buen soporte en español.',
        ideal: 'Si vas a lanzar tu primera página y necesitas tu propio dominio.',
      },
    ],
  },
]

export const noRecomiendo = [
  // { nombre: 'Herramienta X', porque: 'Prometía mucho y el resultado era genérico.' },
]
