/** Genera favicon y apple-touch-icon a partir del isotipo. Uso: npm run icons */
import sharp from 'sharp';
const src = 'src/assets/brand/logo-simple-crop.png';
const pad = (size, padding, bg) =>
  sharp(src)
    .resize(size - padding * 2, size - padding * 2, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .extend({ top: padding, bottom: padding, left: padding, right: padding, background: bg })
    .png();
await pad(64, 2, { r: 0, g: 0, b: 0, alpha: 0 }).toFile('public/favicon.png');
await pad(180, 22, { r: 255, g: 255, b: 255, alpha: 1 }).flatten({ background: '#ffffff' }).toFile('public/apple-touch-icon.png');
console.log('ok: public/favicon.png, public/apple-touch-icon.png');
