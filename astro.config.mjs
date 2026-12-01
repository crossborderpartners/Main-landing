// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
  // Mismo puerto que usaba serve.mjs, para que screenshot.mjs siga funcionando igual.
  server: { port: 3000 },
  // La herramienta de la ZLC ahora vive dentro de la página del servicio.
  redirects: {
    '/herramientas/zona-libre-colon': '/zona-libre-colon#test',
  },
});
