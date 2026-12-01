import { useState, type FormEvent } from 'react';
import Icon from './Icon';
import { formToObject, submitLead } from '../../lib/leads';

const BUSINESS = ['Supermercado o minimarket', 'Distribuidor mayorista', 'Restaurante u hotel (HORECA)', 'Tienda especializada', 'Otro'];
const VOLUME = ['Menos de US$ 2.000 al mes', 'US$ 2.000 – 10.000 al mes', 'Más de US$ 10.000 al mes', 'Aún no lo sé'];
const INTERESTS = ['Alimentos procesados', 'Frutas y verduras', 'Café y cacao', 'Bebidas', 'Cuidado personal', 'Hogar'];

/** Solicitud de cuenta mayorista para compradores en Panamá. */
export default function WholesaleAccountForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) return form.reportValidity();
    setStatus('sending');
    const { ok } = await submitLead('cuenta-mayorista', formToObject(form));
    setStatus(ok ? 'done' : 'error');
  };

  if (status === 'done') {
    return (
      <div className="pop-in surface-float border border-cbp-line p-8 sm:p-10">
        <Icon name="check" className="w-9 h-9 text-cbp-green-dark" strokeWidth={2} />
        <p className="mt-5 font-heading font-extrabold text-2xl tracking-tight">Solicitud recibida</p>
        <p className="mt-2 text-cbp-muted">Validamos los datos de tu empresa y te enviamos las condiciones de tu cuenta mayorista.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="surface-float border border-cbp-line p-6 sm:p-9 space-y-5">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="wa-empresa" className="field-label">Razón social</label>
          <input id="wa-empresa" name="empresa" required autoComplete="organization" className="field" />
        </div>
        <div>
          <label htmlFor="wa-ruc" className="field-label">RUC</label>
          <input id="wa-ruc" name="ruc" required className="field" placeholder="Registro Único de Contribuyente" />
        </div>
        <div>
          <label htmlFor="wa-tipo" className="field-label">Tipo de negocio</label>
          <select id="wa-tipo" name="tipo_negocio" required className="field" defaultValue="">
            <option value="" disabled>Selecciona…</option>
            {BUSINESS.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="wa-ciudad" className="field-label">Ciudad</label>
          <input id="wa-ciudad" name="ciudad" required className="field" placeholder="Ej. Ciudad de Panamá" />
        </div>
        <div>
          <label htmlFor="wa-contacto" className="field-label">Persona de contacto</label>
          <input id="wa-contacto" name="contacto" required autoComplete="name" className="field" />
        </div>
        <div>
          <label htmlFor="wa-email" className="field-label">Correo</label>
          <input id="wa-email" name="email" type="email" required autoComplete="email" className="field" />
        </div>
        <div>
          <label htmlFor="wa-tel" className="field-label">Teléfono o WhatsApp</label>
          <input id="wa-tel" name="telefono" type="tel" required autoComplete="tel" className="field" placeholder="+507" />
        </div>
        <div>
          <label htmlFor="wa-vol" className="field-label">Compras estimadas</label>
          <select id="wa-vol" name="volumen" className="field">
            {VOLUME.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </div>
      </div>
      <fieldset>
        <legend className="field-label">Categorías de interés</legend>
        <div className="flex flex-wrap gap-2">
          {INTERESTS.map((c) => (
            <label key={c} className="choice !w-auto !py-2 !px-3.5 !rounded-[6px] has-[:checked]:!border-cbp-green has-[:checked]:!bg-cbp-green-soft text-[0.86rem] font-medium">
              <input type="checkbox" name="intereses" value={c} className="accent-[#2BB04A]" />
              {c}
            </label>
          ))}
        </div>
      </fieldset>
      <button type="submit" className="btn btn-dark w-full sm:w-auto" disabled={status === 'sending'}>
        {status === 'sending' ? 'Enviando…' : 'Solicitar cuenta mayorista'}
        <Icon name="arrowRight" className="btn-arrow w-4 h-4" strokeWidth={2.2} />
      </button>
      {status === 'error' && (
        <p className="text-[0.85rem] text-cbp-red" role="alert">
          No pudimos enviar la solicitud. Intenta de nuevo o escríbenos por WhatsApp.
        </p>
      )}
    </form>
  );
}
