/**
 * Cotizador PYSTA (CrossBorder Hub, lado comprador).
 * ───────────────────────────────────────────────────
 * PENDIENTE: reemplazar las referencias de ejemplo por el catálogo real de PYSTA
 * (nombre, presentación, unidades por caja, pedido mínimo y precio por caja en USD).
 * - Si `priceUSD` es `null`, el cotizador no muestra precio y arma una solicitud de cotización.
 * - Cuando el catálogo real esté cargado, poner `CATALOG_IS_SAMPLE = false` para quitar el aviso.
 */

export const CATALOG_IS_SAMPLE = true;

export interface PystaProduct {
  sku: string;
  name: string;
  presentation: string;
  unitsPerCase: number;
  minCases: number;
  priceUSD: number | null;
}

export const PYSTA_PRODUCTS: PystaProduct[] = [
  { sku: 'PYS-001', name: 'Referencia 01', presentation: 'Presentación por confirmar', unitsPerCase: 12, minCases: 5, priceUSD: null },
  { sku: 'PYS-002', name: 'Referencia 02', presentation: 'Presentación por confirmar', unitsPerCase: 12, minCases: 5, priceUSD: null },
  { sku: 'PYS-003', name: 'Referencia 03', presentation: 'Presentación por confirmar', unitsPerCase: 24, minCases: 5, priceUSD: null },
  { sku: 'PYS-004', name: 'Referencia 04', presentation: 'Presentación por confirmar', unitsPerCase: 24, minCases: 5, priceUSD: null },
];

/** Descuento por volumen (sobre el total de cajas del pedido) cuando hay precios cargados. */
export const VOLUME_TIERS = [
  { minCases: 0, discount: 0, label: 'Precio base' },
  { minCases: 50, discount: 0.03, label: '50+ cajas' },
  { minCases: 150, discount: 0.06, label: '150+ cajas' },
];
