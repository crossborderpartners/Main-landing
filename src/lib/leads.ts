/**
 * Envío de formularios (contacto, descargas, postulaciones, cuentas mayoristas…).
 * ─────────────────────────────────────────────────────────────────────────────
 * PENDIENTE: conectar un receptor. Basta con definir la variable de entorno
 * `PUBLIC_LEADS_ENDPOINT` (en un archivo `.env`) con la URL de un servicio que
 * acepte POST JSON, por ejemplo:
 *   - Formspree:  https://formspree.io/f/xxxxxxx
 *   - Web3Forms, Basin, Getform, un webhook de Make/Zapier/n8n o un endpoint propio.
 *
 * Mientras no exista, los formularios funcionan de cara al usuario (muestran
 * confirmación y liberan la descarga) pero los datos solo quedan en la consola.
 */

export type LeadType =
  | 'contacto'
  | 'descarga-muestra-diagnostico'
  | 'pre-diagnostico-exportacion'
  | 'estimador-importacion'
  | 'test-zona-libre'
  | 'postulacion-producto'
  | 'cuenta-mayorista'
  | 'cotizacion-pysta'
  | 'hub-acceso-anticipado';

const ENDPOINT = import.meta.env.PUBLIC_LEADS_ENDPOINT as string | undefined;

export async function submitLead(type: LeadType, data: Record<string, unknown>): Promise<{ ok: boolean }> {
  const payload = {
    tipo: type,
    pagina: typeof window !== 'undefined' ? window.location.pathname : '',
    fecha: new Date().toISOString(),
    ...data,
  };

  if (!ENDPOINT) {
    console.info('[CrossBorder] Formulario sin receptor configurado (PUBLIC_LEADS_ENDPOINT):', payload);
    return { ok: true };
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });
    return { ok: res.ok };
  } catch {
    return { ok: false };
  }
}

/** Convierte un <form> en objeto plano (los checkbox repetidos quedan como lista). */
export function formToObject(form: HTMLFormElement) {
  const out: Record<string, string | string[]> = {};
  new FormData(form).forEach((value, key) => {
    const v = String(value);
    const prev = out[key];
    if (prev === undefined) out[key] = v;
    else out[key] = Array.isArray(prev) ? [...prev, v] : [prev, v];
  });
  return out;
}
