/** Formatos numéricos en español de Colombia (puntos de miles, coma decimal). */

const cop = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });
const usd = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const num = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 });

/** 800000 → "$ 800.000" */
export const formatCOP = (value: number) => cop.format(Math.round(value));
/** 1250 → "US$ 1.250" */
export const formatUSD = (value: number) => usd.format(Math.round(value));
export const formatNumber = (value: number) => num.format(value);

/** Redondea a 2 cifras significativas para rangos ("$ 4.300.000"). */
export const roundNice = (value: number) => {
  if (value <= 0) return 0;
  const magnitude = 10 ** Math.max(0, Math.floor(Math.log10(value)) - 1);
  return Math.round(value / magnitude) * magnitude;
};

/** Millones compactos: 4300000 → "4,3 M" */
export const formatMillions = (value: number) =>
  `${new Intl.NumberFormat('es-CO', { maximumFractionDigits: value >= 10_000_000 ? 0 : 1 }).format(value / 1_000_000)} M`;

/** Precio "desde" de un servicio, o el texto cuando no está definido. */
export const priceLabel = (priceFrom: number | null) => (priceFrom === null ? 'Cotización a medida' : `Desde COP ${num.format(priceFrom)}`);
export const durationLabel = (duration: string | null) => duration ?? 'Según alcance';
