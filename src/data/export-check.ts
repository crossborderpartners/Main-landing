/**
 * Pre-diagnóstico de exportación (servicio 01).
 * 8 preguntas en 4 áreas de 2 preguntas cada una. Cada respuesta vale 0, 1 o 2 puntos.
 * Las recomendaciones aparecen para cada respuesta que no obtenga el puntaje máximo.
 */

export type AreaId = 'producto' | 'cumplimiento' | 'mercado' | 'operacion';

export const AREA_LABELS: Record<AreaId, string> = {
  producto: 'Producto y precio',
  cumplimiento: 'Empaque, etiquetado y registros',
  mercado: 'Mercado y comprador',
  operacion: 'Capacidad y formalización',
};

export interface Question {
  id: string;
  area: AreaId;
  text: string;
  hint?: string;
  options: { label: string; score: 0 | 1 | 2 }[];
  advice: string;
}

export const QUESTIONS: Question[] = [
  {
    id: 'partida',
    area: 'producto',
    text: '¿Conoces la subpartida arancelaria de tu producto?',
    hint: 'Es el código de 10 dígitos que identifica tu producto ante la aduana.',
    options: [
      { label: 'Sí, la tengo confirmada', score: 2 },
      { label: 'Tengo una idea, pero no la he confirmado', score: 1 },
      { label: 'No sé cuál es', score: 0 },
    ],
    advice: 'Confirma la subpartida arancelaria: de ella dependen los aranceles en destino, los requisitos y las preferencias de los acuerdos comerciales.',
  },
  {
    id: 'empaque',
    area: 'cumplimiento',
    text: '¿Tu empaque y etiquetado cumplen las normas del país de destino?',
    hint: 'Idioma, información nutricional, datos del importador, código de barras, materiales.',
    options: [
      { label: 'Sí, ya está adaptado', score: 2 },
      { label: 'Tengo el empaque para Colombia, sin adaptar', score: 1 },
      { label: 'No lo he revisado', score: 0 },
    ],
    advice: 'Revisa la norma de etiquetado del destino: es una de las causas más comunes de mercancía retenida en frontera.',
  },
  {
    id: 'registro',
    area: 'cumplimiento',
    text: '¿Tu producto necesita registro sanitario o permisos especiales?',
    hint: 'INVIMA, ICA, registros en el país de destino o certificaciones del comprador.',
    options: [
      { label: 'Sí, y ya los tengo', score: 2 },
      { label: 'Sí, están en trámite', score: 1 },
      { label: 'No sé si los necesito', score: 0 },
      { label: 'Mi producto no los requiere', score: 2 },
    ],
    advice: 'Identifica los registros y permisos sanitarios exigidos en Colombia y en destino. Algunos tardan meses y bloquean el despacho.',
  },
  {
    id: 'comprador',
    area: 'mercado',
    text: '¿Tienes un comprador identificado en el exterior?',
    options: [
      { label: 'Sí, con pedido o carta de intención', score: 2 },
      { label: 'Tengo contactos, pero nada concreto', score: 1 },
      { label: 'Todavía no', score: 0 },
    ],
    advice: 'Valida al menos tres compradores potenciales con muestra y ficha técnica antes de producir para exportar.',
  },
  {
    id: 'mercado',
    area: 'mercado',
    text: '¿Ya elegiste un mercado de destino?',
    options: [
      { label: 'Sí, uno definido y estudiado', score: 2 },
      { label: 'Tengo 2 o 3 opciones en mente', score: 1 },
      { label: 'Todavía no', score: 0 },
    ],
    advice: 'Prioriza un mercado con demanda comprobada, acceso arancelario favorable y una logística que puedas sostener.',
  },
  {
    id: 'formal',
    area: 'operacion',
    text: '¿Tu empresa está lista para exportar en lo formal?',
    hint: 'RUT actualizado con la responsabilidad de exportador y facturación electrónica.',
    options: [
      { label: 'Sí, todo está al día', score: 2 },
      { label: 'Empresa formal, pero sin registro como exportador', score: 1 },
      { label: 'Aún no estoy formalizado', score: 0 },
    ],
    advice: 'Actualiza el RUT con la responsabilidad de usuario aduanero exportador ante la DIAN antes del primer despacho.',
  },
  {
    id: 'capacidad',
    area: 'operacion',
    text: '¿Puedes producir volumen adicional para exportar sin desatender a tus clientes actuales?',
    options: [
      { label: 'Sí, tengo capacidad', score: 2 },
      { label: 'Con ajustes o inversión', score: 1 },
      { label: 'Por ahora no', score: 0 },
    ],
    advice: 'Calcula tu capacidad real por mes: un comprador internacional espera continuidad, no un solo envío.',
  },
  {
    id: 'precio',
    area: 'producto',
    text: '¿Tienes calculado tu precio de exportación (EXW o FOB)?',
    options: [
      { label: 'Sí, con todos los costos', score: 2 },
      { label: 'Tengo mi precio nacional, no el de exportación', score: 1 },
      { label: 'No', score: 0 },
    ],
    advice: 'Construye tu precio EXW y FOB con todos los costos de exportación para saber si el margen aguanta frente al mercado.',
  },
];

export type Light = 'green' | 'amber' | 'red';

export const VERDICTS: Record<Light, { label: string; title: string; text: string }> = {
  green: {
    label: 'Verde',
    title: 'Estás listo para dar el paso.',
    text: 'Tu empresa tiene las bases. El Diagnóstico Exportador confirma mercado, requisitos y precio para que tu primer despacho salga bien.',
  },
  amber: {
    label: 'Amarillo',
    title: 'Vas bien, con brechas por cerrar.',
    text: 'Tienes avances, pero hay puntos que pueden frenar o encarecer tu primera exportación. El Diagnóstico te dice cuáles atacar primero.',
  },
  red: {
    label: 'Rojo',
    title: 'Hay trabajo previo antes de exportar.',
    text: 'Exportar hoy sería arriesgado. El Diagnóstico Exportador te entrega el plan para llegar listo, con prioridades y fechas.',
  },
};

/** Semáforo de un área a partir del promedio (0–2) de sus respuestas. */
export const areaLight = (avg: number): Light => (avg >= 1.5 ? 'green' : avg >= 0.75 ? 'amber' : 'red');

/** Semáforo general: verde exige ≥ 75 % y ningún área en rojo. */
export function overallLight(points: number, max: number, anyRed: boolean): Light {
  const pct = points / max;
  if (pct < 0.45) return 'red';
  if (pct >= 0.75 && !anyRed) return 'green';
  return 'amber';
}
