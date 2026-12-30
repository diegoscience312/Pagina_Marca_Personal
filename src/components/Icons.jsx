// Íconos de línea (stroke) usados en el home y las páginas nuevas.
const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export const ArrowUpRight = ({ className = 'w-4 h-4' }) => (
  <svg {...base} className={className}><path d="M7 17 17 7" /><path d="M8 7h9v9" /></svg>
)

export const ArrowRight = ({ className = 'w-4 h-4' }) => (
  <svg {...base} className={className}><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
)

export const Layers = ({ className = 'w-5 h-5' }) => (
  <svg {...base} className={className}>
    <path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 13 9 5 9-5" />
  </svg>
)

export const Book = ({ className = 'w-5 h-5' }) => (
  <svg {...base} className={className}>
    <path d="M12 6.5C10.5 5 8 4.5 4 4.5v14c4 0 6.5.5 8 2 1.5-1.5 4-2 8-2v-14c-4 0-6.5.5-8 2Z" /><path d="M12 6.5v14" />
  </svg>
)

export const User = ({ className = 'w-5 h-5' }) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
  </svg>
)

export const Briefcase = ({ className = 'w-5 h-5' }) => (
  <svg {...base} className={className}>
    <rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" /><path d="M3 13h18" />
  </svg>
)

export const Play = ({ className = 'w-5 h-5' }) => (
  <svg {...base} className={className}><path d="M7 4.5v15l12-7.5-12-7.5Z" /></svg>
)

export const Mail = ({ className = 'w-5 h-5' }) => (
  <svg {...base} className={className}>
    <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" />
  </svg>
)

export const Users = ({ className = 'w-5 h-5' }) => (
  <svg {...base} className={className}>
    <circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c0-3.5 2.9-6 6.5-6s6.5 2.5 6.5 6" />
    <path d="M16 4.6a3.5 3.5 0 0 1 0 6.8" /><path d="M18 14.3c2.1.7 3.5 2.8 3.5 5.7" />
  </svg>
)

export const Sparkle = ({ className = 'w-5 h-5' }) => (
  <svg {...base} className={className}>
    <path d="M12 3c.5 4.5 2.5 6.5 7 7-4.5.5-6.5 2.5-7 7-.5-4.5-2.5-6.5-7-7 4.5-.5 6.5-2.5 7-7Z" />
  </svg>
)

export const Menu = ({ className = 'w-5 h-5' }) => (
  <svg {...base} className={className}><path d="M4 8h16" /><path d="M4 16h10" /></svg>
)

export const Close = ({ className = 'w-5 h-5' }) => (
  <svg {...base} className={className}><path d="M6 6l12 12" /><path d="M18 6 6 18" /></svg>
)

// Íconos de marca (relleno)
export const Instagram = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg {...base} className={className}>
    <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
)

export const TikTok = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.15 8.15 0 0 0 4.77 1.52V6.74a4.85 4.85 0 0 1-1-.05z" />
  </svg>
)

export const LinkedIn = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg {...base} className={className}>
    <rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10.5V16" /><path d="M8 7.5v.01" /><path d="M12 16v-5.5" /><path d="M12 13c0-1.7 1-2.7 2.3-2.7S16 11.2 16 13v3" />
  </svg>
)
