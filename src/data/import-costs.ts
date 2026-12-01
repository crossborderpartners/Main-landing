/**
 * Estimador de costo de importación a Colombia (servicio 04).
 * ────────────────────────────────────────────────────────────
 * Es una versión simplificada de la matriz de costos de la Asesoría Básica:
 * devuelve un RANGO (mínimo–máximo), no una cifra exacta.
 *
 * PENDIENTE: el equipo de CrossBorder debe revisar estos valores de referencia
 * con sus tarifas reales (fletes, agencia, puerto) y actualizarlos cuando cambie el mercado.
 * Todos los valores logísticos están en USD salvo que el nombre diga COP.
 */

export type OriginId = 'asia' | 'usa' | 'ue' | 'latam' | 'zlc';
export type ModeId = 'lcl' | 'fcl' | 'air';
export type CategoryId = 'insumos' | 'maquinaria' | 'consumo' | 'alimentos' | 'textil' | 'nose';

type Range = [number, number];

export const ORIGINS: { id: OriginId; label: string; hasFta: boolean; note?: string }[] = [
  { id: 'asia', label: 'China u otro país de Asia', hasFta: false, note: 'Colombia no tiene TLC vigente con China.' },
  { id: 'usa', label: 'Estados Unidos', hasFta: true },
  { id: 'ue', label: 'Unión Europea', hasFta: true },
  { id: 'latam', label: 'México o Latinoamérica', hasFta: true, note: 'Alianza del Pacífico, CAN, Mercosur y otros acuerdos.' },
  { id: 'zlc', label: 'Zona Libre de Colón (Panamá)', hasFta: false, note: 'El TLC Colombia–Panamá no está vigente.' },
];

export const MODES: { id: ModeId; label: string; hint: string }[] = [
  { id: 'lcl', label: 'Marítimo consolidado', hint: 'Carga suelta (LCL), compartes contenedor' },
  { id: 'fcl', label: 'Marítimo contenedor completo', hint: 'FCL de 20 o 40 pies' },
  { id: 'air', label: 'Aéreo', hint: 'Carga urgente o de alto valor' },
];

/** Arancel (%) e IVA (%) de referencia por tipo de mercancía. */
export const CATEGORIES: { id: CategoryId; label: string; tariff: Range; iva: Range }[] = [
  { id: 'insumos', label: 'Materias primas e insumos', tariff: [0, 5], iva: [19, 19] },
  { id: 'maquinaria', label: 'Maquinaria, equipos y repuestos', tariff: [0, 10], iva: [19, 19] },
  { id: 'consumo', label: 'Bienes de consumo (hogar, electrónica, juguetes…)', tariff: [5, 15], iva: [19, 19] },
  { id: 'alimentos', label: 'Alimentos y bebidas', tariff: [5, 20], iva: [0, 19] },
  { id: 'textil', label: 'Textiles, confecciones y calzado', tariff: [15, 40], iva: [19, 19] },
  { id: 'nose', label: 'No estoy seguro', tariff: [0, 20], iva: [19, 19] },
];

/** Flete internacional hasta puerto/aeropuerto colombiano, por origen. */
export const FREIGHT: Record<OriginId, { lclPerWM: Range; fcl20: Range; airPerKg: Range }> = {
  asia: { lclPerWM: [70, 150], fcl20: [1800, 3800], airPerKg: [4, 8] },
  usa: { lclPerWM: [60, 130], fcl20: [1500, 3000], airPerKg: [2.5, 5] },
  ue: { lclPerWM: [70, 140], fcl20: [1800, 3500], airPerKg: [3.5, 7] },
  latam: { lclPerWM: [60, 120], fcl20: [1000, 2400], airPerKg: [2.5, 5] },
  zlc: { lclPerWM: [50, 110], fcl20: [800, 1800], airPerKg: [2, 4] },
};

export const LOGISTICS = {
  lclFixedUSD: [150, 300] as Range, // consolidación, documentos, BL
  fcl40Factor: 1.35, // un 40' cuesta ~35 % más que un 20'
  fcl20MaxM3: 28,
  fcl40MaxM3: 58,
  airVolumetricKgPerM3: 167,
  airMinUSD: [100, 150] as Range,
  insuranceRate: [0.003, 0.006] as Range, // sobre FOB + flete
  insuranceMinUSD: 25,
};

/** Gastos en Colombia (COP). */
export const DESTINATION_COP = {
  customsBrokerRate: [0.003, 0.005] as Range, // honorarios agencia de aduanas sobre CIF
  customsBrokerMin: [450_000, 750_000] as Range,
  portAndStorage: {
    lcl: [900_000, 2_200_000] as Range, // puerto, desconsolidación, bodegaje
    fclPerContainer: [1_800_000, 3_800_000] as Range,
    air: [500_000, 1_400_000] as Range,
  },
  inlandTransport: {
    lcl: [400_000, 1_500_000] as Range, // a una ciudad principal
    fclPerContainer: [2_500_000, 6_500_000] as Range,
    air: [150_000, 500_000] as Range,
  },
};

/** TRM de respaldo si no se puede consultar la del día. */
export const FALLBACK_TRM = 3_500;
/** Datos abiertos de Colombia: TRM vigente (Superintendencia Financiera). */
export const TRM_API = 'https://www.datos.gov.co/resource/32sa-8pi3.json?$order=vigenciadesde%20DESC&$limit=1';

/* ───────────────────────── Cálculo ───────────────────────── */

export interface EstimateInput {
  fobUSD: number;
  origin: OriginId;
  mode: ModeId;
  category: CategoryId;
  weightKg: number;
  volumeM3: number;
  fta: 'si' | 'no' | 'nose';
  trm: number;
  units?: number;
}

export interface Line {
  key: string;
  label: string;
  min: number; // COP
  max: number; // COP
}

export function estimate(i: EstimateInput) {
  const f = FREIGHT[i.origin];
  const L = LOGISTICS;
  const both = (fn: (k: 0 | 1) => number): Range => [fn(0), fn(1)];

  // — Flete —
  let containers = { n20: 0, n40: 0 };
  const freightUSD = both((k) => {
    if (i.mode === 'lcl') {
      const wm = Math.max(1, i.weightKg / 1000, i.volumeM3);
      return wm * f.lclPerWM[k] + L.lclFixedUSD[k];
    }
    if (i.mode === 'air') {
      const chargeable = Math.max(i.weightKg, i.volumeM3 * L.airVolumetricKgPerM3);
      return Math.max(L.airMinUSD[k], chargeable * f.airPerKg[k]);
    }
    // FCL: llenamos contenedores de 40' y el resto en uno de 20' o 40'
    const vol = Math.max(i.volumeM3, 1);
    const n40 = Math.floor(vol / L.fcl40MaxM3);
    const rest = vol - n40 * L.fcl40MaxM3;
    const extra20 = rest > 0 && rest <= L.fcl20MaxM3 ? 1 : 0;
    const extra40 = rest > L.fcl20MaxM3 ? 1 : 0;
    containers = { n20: extra20, n40: n40 + extra40 };
    return containers.n20 * f.fcl20[k] + containers.n40 * f.fcl20[k] * L.fcl40Factor;
  });
  const nContainers = Math.max(1, containers.n20 + containers.n40);

  const insuranceUSD = both((k) => Math.max(L.insuranceMinUSD, (i.fobUSD + freightUSD[k]) * L.insuranceRate[k]));
  const cifUSD = both((k) => i.fobUSD + freightUSD[k] + insuranceUSD[k]);

  // — Arancel e IVA —
  const cat = CATEGORIES.find((c) => c.id === i.category)!;
  const originHasFta = ORIGINS.find((o) => o.id === i.origin)!.hasFta;
  const fta = originHasFta ? i.fta : 'no';
  const tariffPct: Range = fta === 'si' ? [0, cat.tariff[0]] : fta === 'no' ? cat.tariff : [0, cat.tariff[1]];
  const tariffUSD = both((k) => cifUSD[k] * (tariffPct[k] / 100));
  const ivaUSD = both((k) => (cifUSD[k] + tariffUSD[k]) * (cat.iva[k] / 100));

  // — Gastos en destino (COP) —
  const D = DESTINATION_COP;
  const per = i.mode === 'fcl' ? nContainers : 1;
  const port = i.mode === 'fcl' ? D.portAndStorage.fclPerContainer : D.portAndStorage[i.mode];
  const inland = i.mode === 'fcl' ? D.inlandTransport.fclPerContainer : D.inlandTransport[i.mode];
  const brokerCOP = both((k) => Math.max(D.customsBrokerMin[k], cifUSD[k] * i.trm * D.customsBrokerRate[k]));
  const destinationCOP = both((k) => brokerCOP[k] + port[k] * per + inland[k] * per);

  const cop = (usd: Range): Range => [usd[0] * i.trm, usd[1] * i.trm];
  const lines: Line[] = [
    { key: 'fob', label: 'Mercancía (valor FOB)', min: i.fobUSD * i.trm, max: i.fobUSD * i.trm },
    { key: 'flete', label: 'Flete internacional y seguro', min: cop(freightUSD)[0] + cop(insuranceUSD)[0], max: cop(freightUSD)[1] + cop(insuranceUSD)[1] },
    { key: 'arancel', label: `Arancel (${tariffPct[0]} % – ${tariffPct[1]} %)`, min: cop(tariffUSD)[0], max: cop(tariffUSD)[1] },
    { key: 'iva', label: cat.iva[0] === cat.iva[1] ? `IVA (${cat.iva[0]} %)` : `IVA (${cat.iva[0]} % – ${cat.iva[1]} %)`, min: cop(ivaUSD)[0], max: cop(ivaUSD)[1] },
    { key: 'destino', label: 'Agencia de aduanas, puerto y transporte a tu bodega', min: destinationCOP[0], max: destinationCOP[1] },
  ];

  const total: Range = [lines.reduce((a, l) => a + l.min, 0), lines.reduce((a, l) => a + l.max, 0)];
  const iva = lines.find((l) => l.key === 'iva')!;
  const totalWithoutIva: Range = [total[0] - iva.min, total[1] - iva.max];
  const fobCOP = i.fobUSD * i.trm;

  return {
    lines,
    total,
    totalWithoutIva,
    factor: [total[0] / fobCOP, total[1] / fobCOP] as Range,
    perUnit: i.units && i.units > 0 ? ([total[0] / i.units, total[1] / i.units] as Range) : null,
    tariffPct,
    containers: i.mode === 'fcl' ? containers : null,
  };
}
