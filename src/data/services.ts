/**
 * Los 7 servicios de CrossBorder Partners.
 * ─────────────────────────────────────────
 * Es la fuente de la herramienta "Encuentra tu servicio", de la tabla
 * "Los 7 servicios", del formulario de contacto y de los resultados de
 * cada herramienta.
 *
 * Datos confirmados en el brief:
 *   01 Diagnóstico Exportador .......... 5 días hábiles
 *   04 Asesoría Básica de Importación ... incluye la matriz de costos
 *   06 Comercialización en Panamá (Hub)
 *   07 Trading y Zona Libre de Colón
 *
 * Precios: todos los servicios se cotizan a medida (decisión del equipo, dic. 2026),
 * por eso `priceFrom` es `null` y el sitio muestra "Cotización a medida".
 *
 * PENDIENTE: confirmar nombre, alcance y duración de 02, 03 y 05, y la duración
 * de 04, 06 y 07. Mientras `duration` sea `null`, el sitio muestra "Según alcance"
 * en lugar de inventar una cifra.
 */

export type ServiceId = '01' | '02' | '03' | '04' | '05' | '06' | '07';
export type ServiceArea = 'exportar' | 'importar' | 'panama' | 'zlc';
export type ToolKey = 'export' | 'import' | 'zlc' | 'apply';

export interface Service {
  id: ServiceId;
  name: string;
  area: ServiceArea;
  /** Una línea: para quién es y qué resuelve. */
  summary: string;
  includes: string[];
  /** Ej. '5 días hábiles'. `null` = se muestra "Según alcance". */
  duration: string | null;
  /** En COP. `null` = se muestra "Cotización a medida". */
  priceFrom: number | null;
  /** Herramienta gratuita relacionada. */
  tool?: ToolKey;
}

export const SERVICES: Service[] = [
  {
    id: '01',
    name: 'Diagnóstico Exportador',
    area: 'exportar',
    summary: 'Te decimos si tu producto está listo para exportar, a qué mercado conviene llevarlo y qué te falta.',
    includes: [
      'Clasificación arancelaria del producto',
      'Revisión de empaque, etiquetado y registros sanitarios',
      'Costos y precio de exportación de referencia',
      'Informe con semáforo: viabilidad, cumplimiento, costos y conclusiones',
    ],
    duration: '5 días hábiles',
    priceFrom: null,
    tool: 'export',
  },
  {
    id: '02',
    name: 'Acompañamiento Exportador', // PENDIENTE: confirmar nombre y alcance
    area: 'exportar',
    summary: 'Te guiamos paso a paso en tu primera exportación mientras tu equipo ejecuta.',
    includes: [
      'Plan de exportación por etapas',
      'Documentos: factura, lista de empaque y certificado de origen',
      'Elección de Incoterm y operador logístico',
      'Sesiones de seguimiento hasta el despacho',
    ],
    duration: null,
    priceFrom: null,
    tool: 'export',
  },
  {
    id: '03',
    name: 'Exportación Integral', // PENDIENTE: confirmar nombre y alcance
    area: 'exportar',
    summary: 'Nos encargamos de toda la operación, desde encontrar el comprador hasta el despacho.',
    includes: [
      'Búsqueda y validación de compradores',
      'Negociación, contrato y condiciones de pago',
      'Coordinación logística y aduanera',
      'Seguimiento hasta la entrega en destino',
    ],
    duration: null,
    priceFrom: null,
    tool: 'export',
  },
  {
    id: '04',
    name: 'Asesoría Básica de Importación',
    area: 'importar',
    summary: 'Sabrás cuánto te cuesta de verdad traer tu mercancía y qué necesitas para nacionalizarla.',
    includes: [
      'Clasificación arancelaria de tus productos',
      'Matriz de costos completa: flete, seguro, arancel, IVA y gastos en destino',
      'Requisitos, vistos buenos y registros previos',
      'Recomendación de Incoterm y modalidad de transporte',
    ],
    duration: null, // PENDIENTE: confirmar duración
    priceFrom: null,
    tool: 'import',
  },
  {
    id: '05',
    name: 'Importación Integral', // PENDIENTE: confirmar nombre y alcance
    area: 'importar',
    summary: 'Nos encargamos de todo: proveedor, transporte, nacionalización y entrega en tu bodega.',
    includes: [
      'Validación de proveedor y negociación',
      'Coordinación de transporte internacional',
      'Nacionalización con agencia de aduanas',
      'Entrega en tu bodega con costos cerrados',
    ],
    duration: null,
    priceFrom: null,
    tool: 'import',
  },
  {
    id: '06',
    name: 'Comercialización en Panamá · CrossBorder Hub',
    area: 'panama',
    summary: 'Evaluamos tu producto colombiano y lo llevamos a compradores mayoristas en Panamá.',
    includes: [
      'Evaluación de producto, volumen y precio',
      'Requisitos de ingreso y registro en Panamá',
      'Presencia en el catálogo mayorista del Hub',
      'Gestión de pedidos con compradores en Panamá',
    ],
    duration: null,
    priceFrom: null,
    tool: 'apply',
  },
  {
    id: '07',
    name: 'Trading y Zona Libre de Colón',
    area: 'zlc',
    summary: 'Compra, almacena y redistribuye desde la Zona Libre de Colón hacia Latinoamérica y el Caribe.',
    includes: [
      'Análisis de conveniencia: ZLC frente a importación directa',
      'Proveedores y compras dentro de la ZLC',
      'Almacenaje y reexportación',
      'Distribución a Colombia, Centroamérica y el Caribe',
    ],
    duration: null,
    priceFrom: null,
    tool: 'zlc',
  },
];

export const serviceById = (id: ServiceId) => SERVICES.find((s) => s.id === id)!;

export const AREAS: { id: ServiceArea; label: string; hint: string }[] = [
  { id: 'exportar', label: 'Exportar mi producto', hint: 'Vender fuera de Colombia' },
  { id: 'importar', label: 'Importar mercancía', hint: 'Traer productos a Colombia' },
  { id: 'panama', label: 'Vender o comprar en Panamá', hint: 'CrossBorder Hub' },
  { id: 'zlc', label: 'Operar en la Zona Libre de Colón', hint: 'Trading y reexportación' },
];

/**
 * La tabla "¿Cuál servicio necesito?": cada situación lleva a un servicio.
 * `audience: 'buyer'` adapta el resultado a compradores del Hub ("Agendar" preselecciona "CrossBorder Hub (compradores)").
 */
export interface Situation {
  id: string;
  area: ServiceArea;
  label: string;
  service: ServiceId;
  audience?: 'buyer';
}

export const SITUATIONS: Situation[] = [
  { id: 'exp-listo', area: 'exportar', label: 'Tengo un producto y quiero saber si está listo para exportar', service: '01' },
  { id: 'exp-guia', area: 'exportar', label: 'Ya decidí exportar: quiero guía y mi equipo ejecuta', service: '02' },
  { id: 'exp-todo', area: 'exportar', label: 'Quiero exportar y prefiero que se encarguen de todo', service: '03' },
  { id: 'imp-costo', area: 'importar', label: 'Quiero saber cuánto me cuesta y qué necesito para importar', service: '04' },
  { id: 'imp-todo', area: 'importar', label: 'Quiero importar y prefiero que se encarguen de todo', service: '05' },
  { id: 'pa-productor', area: 'panama', label: 'Produzco en Colombia y quiero vender en Panamá', service: '06' },
  { id: 'pa-comprador', area: 'panama', label: 'Compro en Panamá y busco proveedores colombianos', service: '06', audience: 'buyer' },
  { id: 'zlc-revender', area: 'zlc', label: 'Quiero comprar en la Zona Libre para revender', service: '07' },
  { id: 'zlc-distribuir', area: 'zlc', label: 'Quiero tener inventario en la ZLC y distribuir a la región', service: '07' },
  { id: 'zlc-nose', area: 'zlc', label: 'No sé si la Zona Libre le conviene a mi negocio', service: '07' },
];
