/**
 * Datos de contacto y configuración general del sitio.
 * ─────────────────────────────────────────────────────
 * Todo lo que el equipo de CrossBorder Partners puede necesitar cambiar
 * sin tocar el diseño está aquí o en los demás archivos de `src/data/`.
 */

export const SITE = {
  name: 'CrossBorder Partners',
  tagline: 'Conectamos negocios más allá de las fronteras',
  email: 'crossborderpartner@gmail.com',

  /**
   * PENDIENTE: número de WhatsApp en formato internacional, solo dígitos
   * (ej. '573001234567' para Colombia o '5076XXXXXXX' para Panamá).
   * Mientras esté vacío, los botones abren WhatsApp con el mensaje listo
   * y el usuario elige el contacto.
   */
  whatsapp: '',

  /**
   * PENDIENTE (opcional): enlace de agenda (Calendly, Google Calendar, etc.).
   * Si está vacío, "Agendar" lleva al formulario de contacto con el servicio ya elegido.
   */
  bookingUrl: '',

  locations: ['Panamá', 'Zona Libre de Colón', 'Georgetown, Guyana'],
  hours: 'Lun – Vie, 8:00 a. m. – 6:00 p. m. (hora de Panamá y Colombia)',

  socials: {
    linkedin: '', // PENDIENTE: URL de LinkedIn
    instagram: '', // PENDIENTE: URL de Instagram
  },
} as const;

/** Páginas del sitio (menú, footer y enlaces internos). */
export const PAGES = {
  servicios: { href: '/servicios', title: 'Todos los servicios', short: 'Los 7 servicios, con alcance, plazo y precio.' },
  exportar: { href: '/exportar', title: 'Exportar', short: 'Del diagnóstico de tu producto al primer despacho.' },
  importar: { href: '/importar', title: 'Importar', short: 'Costos claros y nacionalización sin sorpresas.' },
  zlc: { href: '/zona-libre-colon', title: 'Zona Libre de Colón', short: 'Compra, almacena y redistribuye desde Panamá.' },
  hub: { href: '/hub', title: 'CrossBorder Hub', short: 'Productos colombianos para compradores en Panamá.' },
  guyana: { href: '/guyana', title: 'Guyana', short: 'La economía que más crece en el mundo.' },
  nosotros: { href: '/nosotros', title: 'Nosotros', short: 'Quiénes somos y cómo trabajamos.' },
  contacto: { href: '/contacto', title: 'Contacto', short: 'Agenda una conversación inicial sin costo.' },
} as const;

/** Rutas de las herramientas (se usan en el menú, tarjetas y resultados). */
export const TOOLS = {
  finder: { href: '/servicios#buscador', title: 'Encuentra tu servicio', short: 'Elige tu situación y te decimos qué servicio necesitas.' },
  export: {
    href: '/herramientas/pre-diagnostico-exportacion',
    title: 'Pre-diagnóstico de exportación',
    short: '8 preguntas y un semáforo sobre qué tan listo estás para exportar.',
  },
  import: {
    href: '/herramientas/costo-importacion',
    title: 'Estimador de costo de importación',
    short: 'Rango de lo que cuesta poner tu mercancía en Colombia.',
  },
  zlc: {
    href: '/zona-libre-colon#test',
    title: '¿Te conviene la Zona Libre de Colón?',
    short: 'Un test de 4 preguntas con las cifras clave de la ZLC.',
  },
  apply: {
    href: '/hub/postula-tu-producto',
    title: 'Postula tu producto',
    short: 'Para productores colombianos que quieren vender en Panamá.',
  },
  hub: {
    href: '/hub#cotizador',
    title: 'Hub para compradores',
    short: 'Cuenta mayorista y cotizador PYSTA para compradores en Panamá.',
  },
} as const;
