/**
 * Clientes de la franja "Marcas con las que hemos trabajado" (página de inicio).
 * ─────────────────────────────────────────
 * Los logos son versiones blancas y transparentes que se generan a partir de
 * los originales en logos/ con `npm run logos` (scripts/build-client-logos.mjs).
 *
 * El tamaño de cada logo se calcula para que todos pesen parecido (los anchos
 * salen más bajos, los compactos más altos). `scale` lo corrige a ojo:
 * 1 = tamaño calculado, menos de 1 para logos macizos que se ven más grandes.
 */
import type { ImageMetadata } from 'astro';
import teLoCompro from '../assets/clients/te-lo-compro.png';
import fitocol from '../assets/clients/fitocol.png';
import amariaAMaria from '../assets/clients/amaria-a-maria.png';
import pysta from '../assets/clients/pysta.png';

export interface Client {
  name: string;
  logo: ImageMetadata;
  scale?: number;
}

export const CLIENTS: Client[] = [
  { name: 'Te Lo Compro, recicladora industrial', logo: teLoCompro },
  { name: 'Comercializadora Fitocol', logo: fitocol },
  { name: 'Amaría a María', logo: amariaAMaria, scale: 1.06 },
  { name: 'PYSTA', logo: pysta, scale: 0.8 },
];
