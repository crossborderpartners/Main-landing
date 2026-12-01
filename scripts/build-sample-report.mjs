/**
 * Genera el PDF de muestra del Diagnóstico Exportador y las vistas previas de sus páginas.
 *
 *   npm run report
 *
 * Salidas:
 *   public/descargas/muestra-diagnostico-exportador.pdf   (lo que se descarga en el sitio)
 *   src/assets/report/page-1.png … page-5.png             (miniaturas que se muestran en la web)
 *
 * Para editar el contenido del informe, modifica scripts/sample-report/report.html y vuelve a correr el script.
 */
import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = path.join(root, 'scripts/sample-report/report.html');
const pdfOut = path.join(root, 'public/descargas/muestra-diagnostico-exportador.pdf');
const pngDir = path.join(root, 'src/assets/report');
fs.mkdirSync(path.dirname(pdfOut), { recursive: true });
fs.mkdirSync(pngDir, { recursive: true });

const executablePath = [
  process.env.PUPPETEER_EXECUTABLE_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].find((p) => p && fs.existsSync(p));

const browser = await puppeteer.launch({ executablePath, args: ['--no-sandbox', '--allow-file-access-from-files'] });
const page = await browser.newPage();
await page.goto(pathToFileURL(html).href, { waitUntil: 'networkidle0' });
await page.evaluate(() => document.fonts.ready);

await page.pdf({ path: pdfOut, format: 'A4', printBackground: true, preferCSSPageSize: true });
console.log('PDF:', path.relative(root, pdfOut));

// Miniaturas: cada .page a 2x (A4 = 794×1123 px a 96 dpi).
await page.setViewport({ width: 794, height: 1123, deviceScaleFactor: 1.4 });
const pages = await page.$$('.page');
for (let i = 0; i < pages.length; i++) {
  const out = path.join(pngDir, `page-${i + 1}.png`);
  await pages[i].screenshot({ path: out });
  console.log('PNG:', path.relative(root, out));
}

await browser.close();
