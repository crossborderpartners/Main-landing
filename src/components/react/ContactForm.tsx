import { useEffect, useRef, useState, type FormEvent } from 'react';
import Icon from './Icon';
import { SERVICES } from '../../data/services';
import { SELECT_SERVICE_EVENT, takePendingService } from '../../lib/contact';
import { formToObject, submitLead } from '../../lib/leads';

const OPTIONS = [
  ...SERVICES.map((s) => ({ value: s.id, label: `${s.id} · ${s.name}` })),
  { value: 'guyana', label: 'Mercado de Guyana' },
  { value: 'hub', label: 'CrossBorder Hub (compradores)' },
  { value: 'otro', label: 'Otro / aún no lo sé' },
];

export default function ContactForm() {
  const [service, setService] = useState('');
  const [note, setNote] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [highlight, setHighlight] = useState(false);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  // Preselección desde "Agendar" (misma página) o desde otra página (sessionStorage).
  useEffect(() => {
    const apply = (detail: { serviceId: string; note: string }) => {
      setService(detail.serviceId);
      if (detail.note && messageRef.current && !messageRef.current.value) messageRef.current.value = `${detail.note}\n\n`;
      setNote(detail.note);
      setHighlight(true);
      window.setTimeout(() => setHighlight(false), 1600);
    };
    const pending = takePendingService();
    if (pending) apply(pending);
    const onSelect = (e: Event) => apply((e as CustomEvent).detail);
    window.addEventListener(SELECT_SERVICE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, onSelect);
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setStatus('sending');
    const { ok } = await submitLead('contacto', formToObject(form));
    if (ok) {
      form.reset();
      setService('');
      setNote('');
      setStatus('done');
    } else {
      setStatus('error');
    }
  };

  if (status === 'done') {
    return (
      <div id="formulario-contacto" className="pop-in scroll-mt-28 rounded-[6px] bg-cbp-paper p-8 sm:p-10" role="status">
        <Icon name="check" className="w-8 h-8 text-cbp-green-dark" strokeWidth={2.2} />
        <p className="mt-4 font-heading font-extrabold text-2xl tracking-tight">Mensaje recibido</p>
        <p className="mt-2 text-cbp-muted">Te escribimos al correo que dejaste para coordinar la llamada.</p>
        <button type="button" className="btn btn-ghost btn-sm mt-6" onClick={() => setStatus('idle')}>
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form
      id="formulario-contacto"
      className={`scroll-mt-28 rounded-[6px] bg-cbp-paper p-6 sm:p-9 space-y-4 transition-shadow duration-500 ${highlight ? 'shadow-[inset_0_0_0_2px_var(--color-cbp-green)]' : ''}`}
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cf-nombre" className="field-label">
            Nombre
          </label>
          <input id="cf-nombre" type="text" name="nombre" autoComplete="name" placeholder="Tu nombre" className="field" required />
        </div>
        <div>
          <label htmlFor="cf-empresa" className="field-label">
            Empresa
          </label>
          <input id="cf-empresa" type="text" name="empresa" autoComplete="organization" placeholder="Nombre de tu empresa" className="field" />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cf-email" className="field-label">
            Correo
          </label>
          <input id="cf-email" type="email" name="email" autoComplete="email" placeholder="nombre@empresa.com" className="field" required />
        </div>
        <div>
          <label htmlFor="cf-tel" className="field-label">
            WhatsApp <span className="font-normal text-cbp-subtle">(opcional)</span>
          </label>
          <input id="cf-tel" type="tel" name="whatsapp" autoComplete="tel" placeholder="+57 300 000 0000" className="field" />
        </div>
      </div>
      <div>
        <label htmlFor="cf-servicio" className="field-label">
          Servicio de interés
        </label>
        <select id="cf-servicio" name="servicio" className="field" value={service} onChange={(e) => setService(e.target.value)}>
          <option value="">Selecciona un servicio…</option>
          {OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        {note && <p className="field-hint">Viene de la herramienta: {note}</p>}
      </div>
      <div>
        <label htmlFor="cf-mensaje" className="field-label">
          Mensaje
        </label>
        <textarea
          ref={messageRef}
          id="cf-mensaje"
          name="mensaje"
          rows={4}
          placeholder="Cuéntanos qué vendes o compras, a qué país y en qué etapa estás."
          className="field resize-y min-h-[7rem]"
        />
      </div>
      <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={status === 'sending'}>
        {status === 'sending' ? 'Enviando…' : 'Enviar y agendar la llamada'}
        <Icon name="arrowRight" className="btn-arrow w-4 h-4" strokeWidth={2.2} />
      </button>
      {status === 'error' && (
        <p className="text-[0.85rem] text-cbp-red" role="alert">
          No pudimos enviar el mensaje. Escríbenos por WhatsApp o al correo de contacto.
        </p>
      )}
      <p className="text-[0.78rem] text-cbp-subtle">La primera conversación no tiene costo.</p>
    </form>
  );
}
