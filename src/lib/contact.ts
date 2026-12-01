import { SITE } from '../data/site';
import type { ServiceId } from '../data/services';

/** Enlace de WhatsApp con el mensaje ya escrito. */
export function whatsappLink(message: string) {
  const text = encodeURIComponent(message);
  return SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}?text=${text}` : `https://wa.me/?text=${text}`;
}

/** Evento que escucha el formulario de contacto para preseleccionar el servicio. */
export const SELECT_SERVICE_EVENT = 'cbp:select-service';
const STORAGE_KEY = 'cbp:service';

/**
 * "Agendar": si hay enlace de agenda lo abre; si no, lleva al formulario
 * de contacto con el servicio y la nota ya cargados.
 */
export function scheduleService(serviceId: ServiceId | 'guyana' | 'hub', note = '') {
  if (SITE.bookingUrl) {
    window.open(SITE.bookingUrl, '_blank', 'noopener');
    return;
  }
  const detail = { serviceId, note };
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(detail));
  } catch {
    /* modo privado: se ignora */
  }
  // Si la página tiene el formulario, se completa ahí mismo; si no, vamos a /contacto.
  const form = document.getElementById('formulario-contacto');
  if (form) {
    window.dispatchEvent(new CustomEvent(SELECT_SERVICE_EVENT, { detail }));
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    window.location.href = '/contacto#formulario-contacto';
  }
}

/** Lo lee el formulario al montarse (cuando se llega desde otra página). */
export function takePendingService(): { serviceId: string; note: string } | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(STORAGE_KEY);
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
