import Icon from './Icon';
import { scheduleService, whatsappLink } from '../../lib/contact';

interface Props {
  /** Servicio (o 'hub' para compradores) que queda preseleccionado en el formulario de contacto. */
  serviceId: Parameters<typeof scheduleService>[0];
  /** Nota que llega al formulario de contacto (p. ej. el resultado de la herramienta). */
  note?: string;
  waMessage: string;
  tone?: 'light' | 'dark';
  scheduleLabel?: string;
}

/** Botones "Agendar" + "WhatsApp" con el mensaje ya armado. */
export default function ServiceActions({ serviceId, note = '', waMessage, tone = 'light', scheduleLabel = 'Agendar' }: Props) {
  return (
    <div className="flex flex-wrap gap-2.5">
      <button type="button" className="btn btn-primary" onClick={() => scheduleService(serviceId, note)}>
        {scheduleLabel}
      </button>
      <a href={whatsappLink(waMessage)} target="_blank" rel="noopener" className={`btn ${tone === 'dark' ? 'btn-ghost-light' : 'btn-ghost'}`}>
        <Icon name="whatsapp" className={`w-[18px] h-[18px] ${tone === 'dark' ? 'text-cbp-bright' : 'text-cbp-green-dark'}`} />
        Escribir por WhatsApp
      </a>
    </div>
  );
}
