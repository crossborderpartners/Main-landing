/**
 * Zona Libre de Colón: cifras y mini-test (servicio 07).
 * ──────────────────────────────────────────────────────
 * PENDIENTE: reemplazar por las cifras "ya unificadas" del equipo. Las fuentes públicas
 * no coinciden entre sí (p. ej. 2025: US$ 27.886 M según la ZLC; US$ 22.615 M según
 * la Contraloría), así que aquí se usa una sola fuente por dato y se cita debajo.
 */

export interface Figure {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  /** true = sin separador de miles (para años). */
  plain?: boolean;
  label: string;
  /** true = también sale en la sección de la Zona Libre de la página de inicio (se muestran 2). */
  home?: boolean;
}

export const ZLC_FIGURES: Figure[] = [
  { value: 1948, plain: true, label: 'año de creación de la Zona Libre' },
  { value: 1064, suffix: ' ha', label: 'de área franca dividida en nueve sectores' },
  { value: 27886, prefix: 'US$ ', suffix: ' M', label: 'de movimiento comercial en 2025', home: true },
  { value: 11.9, decimals: 1, prefix: '+', suffix: ' %', label: 'de crecimiento frente a 2024', home: true },
];

export const ZLC_SOURCES =
  'Fuentes: Ministerio de Comercio e Industrias de Panamá (área y sectores) e informe anual de la Zona Libre de Colón (movimiento comercial 2025).';

/** Fuente de las cifras marcadas con `home` (sección de la página de inicio). */
export const ZLC_HOME_SOURCE = 'Fuente: informe anual de la Zona Libre de Colón (movimiento comercial 2025).';

export type Fit = 'green' | 'amber' | 'red';

export interface ZlcQuestion {
  id: string;
  text: string;
  options: { label: string; score: number; why: string; tone: 'pro' | 'neutral' | 'con' }[];
}

export const ZLC_QUESTIONS: ZlcQuestion[] = [
  {
    id: 'uso',
    text: '¿Qué quieres hacer con la mercancía?',
    options: [
      { label: 'Revenderla en varios países de la región', score: 3, tone: 'pro', why: 'Reexportar a varios países es justo para lo que existe la Zona Libre.' },
      { label: 'Traerla a Colombia para vender aquí', score: 1, tone: 'neutral', why: 'Si solo vendes en Colombia, la ventaja depende de comprar en lotes pequeños y rápido.' },
      { label: 'Usarla en mi propia empresa', score: 0, tone: 'con', why: 'Para consumo propio, la Zona Libre rara vez compensa el costo extra de operación.' },
    ],
  },
  {
    id: 'compra',
    text: '¿Cómo compras hoy?',
    options: [
      { label: 'Lotes pequeños o mixtos, varias veces al año', score: 3, tone: 'pro', why: 'En la Zona Libre compras por lotes a distribuidores que ya tienen el inventario.' },
      { label: 'Contenedores completos, directo de fábrica', score: 1, tone: 'con', why: 'Si ya llenas contenedores directo de fábrica, un intermediario en Colón suma costo.' },
      { label: 'Todavía no compro en el exterior', score: 1, tone: 'neutral', why: 'Empezar comprando en la Zona Libre reduce el riesgo de tu primera importación.' },
    ],
  },
  {
    id: 'paises',
    text: '¿A cuántos países vendes o quieres vender?',
    options: [
      { label: 'Solo a uno', score: 0, tone: 'con', why: 'Con un solo mercado, la ventaja de redistribuir desde Colón se reduce.' },
      { label: 'A 2 o 3', score: 2, tone: 'pro', why: 'Atender varios mercados desde un solo inventario baja costos.' },
      { label: 'A 4 o más', score: 3, tone: 'pro', why: 'Con cuatro o más mercados, un inventario en Colón suele pagarse solo.' },
    ],
  },
  {
    id: 'reposicion',
    text: '¿Qué tan rápido necesitas reponer inventario?',
    options: [
      { label: 'En días o pocas semanas', score: 3, tone: 'pro', why: 'Desde Colón, la mercancía llega a la región en días, no en semanas.' },
      { label: 'En uno o dos meses', score: 1, tone: 'neutral', why: 'Tu ritmo permite comprar directo; la Zona Libre sirve como respaldo.' },
      { label: 'No es crítico', score: 0, tone: 'con', why: 'Si el tiempo no es crítico, importar directo suele ser más barato.' },
    ],
  },
];

export const ZLC_VERDICTS: Record<Fit, { label: string; title: string; text: string }> = {
  green: {
    label: 'Te conviene',
    title: 'La Zona Libre de Colón encaja con tu operación.',
    text: 'Comprar, almacenar y reexportar desde Colón te deja inventario cerca de tus clientes, compras en lotes más pequeños y la mercancía no paga impuestos de importación mientras está en la zona.',
  },
  amber: {
    label: 'Puede convenirte',
    title: 'Puede convenirte, pero hay que hacer números.',
    text: 'Parte de tu operación se beneficia de la Zona Libre y parte no. Comparar operar desde Colón contra importar directo es lo primero que hacemos en el servicio 07.',
  },
  red: {
    label: 'No por ahora',
    title: 'Probablemente no la necesitas por ahora.',
    text: 'Con un solo mercado y sin urgencia de reposición, importar directo suele ser más simple y barato. Te ayudamos a hacerlo bien.',
  },
};

export const zlcFit = (score: number): Fit => (score >= 8 ? 'green' : score >= 4 ? 'amber' : 'red');
