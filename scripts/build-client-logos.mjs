/**
 * Convierte los logos de clientes (carpeta logos/) en versiones blancas monocromas con fondo
 * transparente para la franja de clientes de la página de inicio. Uso: npm run logos
 *
 * Cada archivo trae su propio fondo, así que se indica cómo separar la marca de ese fondo:
 *  - 'alpha'    PNG ya transparente: se conserva su transparencia.
 *  - 'distance' distancia de color a `bg` (un color o 'corner' = el píxel de la esquina).
 *               Sirve para logos sobre un color plano o con partes blancas que deben quedar caladas.
 *  - 'chroma'   saturación del píxel: descarta grises (contornos blancos, sombras) y conserva el color.
 * `lo` y `hi` son el umbral suave: por debajo de `lo` es fondo, por encima de `hi` es logo.
 *
 * Para añadir un cliente: copia su logo en logos/, agrégalo aquí, corre `npm run logos`
 * y súmalo a src/data/clients.ts.
 */
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const OUT = 'src/assets/clients';
const MAX_HEIGHT = 240; // px de la imagen guardada (se muestra a ~70 px: alcanza para pantallas retina)

const LOGOS = [
  { out: 'te-lo-compro', src: 'logos/Diseno-sin-titulo-17.png', mode: 'alpha' },
  { out: 'fitocol', src: 'logos/WhatsApp Image 2026-11-25 at 2.46.53 PM.jpeg', mode: 'chroma', lo: 12, hi: 34 },
  { out: 'amaria-a-maria', src: 'logos/WhatsApp Image 2026-11-25 at 2.42.14 PM.jpeg', mode: 'distance', bg: 'corner', lo: 70, hi: 150 },
  { out: 'pysta', src: 'logos/Encabezado_v-1735855211-width-600.png', mode: 'distance', bg: [255, 255, 255], lo: 60, hi: 160 },
];

const smooth = (lo, hi, x) => {
  const t = Math.min(1, Math.max(0, (x - lo) / (hi - lo)));
  return t * t * (3 - 2 * t);
};

await mkdir(OUT, { recursive: true });

for (const logo of LOGOS) {
  const { data, info } = await sharp(logo.src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const bg = logo.bg === 'corner' ? [data[0], data[1], data[2]] : logo.bg;
  const out = Buffer.alloc(w * h * 4);
  let left = w, top = h, right = -1, bottom = -1;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const [r, g, b, a] = [data[i], data[i + 1], data[i + 2], data[i + 3]];
      let k = 1;
      if (logo.mode === 'distance') k = smooth(logo.lo, logo.hi, Math.hypot(r - bg[0], g - bg[1], b - bg[2]));
      else if (logo.mode === 'chroma') k = smooth(logo.lo, logo.hi, Math.max(r, g, b) - Math.min(r, g, b));
      const alpha = Math.round(a * k);
      out[i] = out[i + 1] = out[i + 2] = 255;
      out[i + 3] = alpha;
      if (alpha > 24) {
        if (x < left) left = x;
        if (x > right) right = x;
        if (y < top) top = y;
        if (y > bottom) bottom = y;
      }
    }
  }

  const file = `${OUT}/${logo.out}.png`;
  const res = await sharp(out, { raw: { width: w, height: h, channels: 4 } })
    .extract({ left, top, width: right - left + 1, height: bottom - top + 1 })
    .resize({ height: MAX_HEIGHT, withoutEnlargement: true })
    .png({ compressionLevel: 9 })
    .toFile(file);
  console.log(`ok: ${file} (${res.width}×${res.height})`);
}
