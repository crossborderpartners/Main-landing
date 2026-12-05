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
   * WhatsApp Business (+57 310 413 4358), en formato internacional y solo dígitos.
   * Todos los botones y enlaces de WhatsApp del sitio (incluido el botón flotante)
   * salen de aquí a través de `whatsappLink()` en `src/lib/contact.ts`.
   */
  whatsapp: '573104134358',
  /** El mismo número, como se muestra en pantalla (página de contacto). */
  whatsappDisplay: '+57 310 413 4358',

  /**
   * PENDIENTE (opcional): enlace de agenda (Calendly, Google Calendar, etc.).
   * Si está vacío, "Agendar" lleva al formulario de contacto con el servicio ya elegido.
   */
  bookingUrl: '',

  locations: ['Colombia', 'Panamá'],
  //   = espacio que no se parte: "7:00 a. m." nunca queda cortado entre dos líneas.
  hours: 'Lun – Vie, 7:00 a. m. – 5:00 p. m. (hora de Colombia)',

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
} as const;
