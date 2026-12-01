import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import Icon from './Icon';
import { formToObject, submitLead } from '../../lib/leads';
import { whatsappLink } from '../../lib/contact';

const STEPS = ['Tu empresa', 'Tu producto', 'Volumen y precio'] as const;

const CATEGORIES = [
  'Alimentos procesados',
  'Frutas y verduras frescas',
  'Café, cacao y derivados',
  'Bebidas',
  'Cuidado personal y aseo',
  'Hogar y decoración',
  'Otro',
];
const CERTS = ['INVIMA', 'ICA', 'BPM', 'HACCP', 'Orgánico', 'Comercio justo', 'Ninguno todavía'];

function Field({ id, label, optional, hint, children }: { id: string; label: string; optional?: boolean; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label} {optional && <span className="font-normal text-cbp-subtle">(opcional)</span>}
      </label>
      {children}
      {hint && <p className="field-hint">{hint}</p>}
    </div>
  );
}

/** "Postula tu producto": productores colombianos que quieren vender en Panamá (servicio 06). */
export default function ProductApplication() {
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [product, setProduct] = useState('');
  const topRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  /** Valida solo los campos del paso visible. */
  const validStep = (i: number) => {
    const fields = stepRefs.current[i]?.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea') ?? [];
    for (const f of fields) {
      if (!f.checkValidity()) {
        f.reportValidity();
        return false;
      }
    }
    return true;
  };

  const next = () => {
    if (!validStep(step)) return;
    setStep((s) => s + 1);
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (step < STEPS.length - 1) return next();
    if (!validStep(step)) return;
    const data = formToObject(e.currentTarget);
    setProduct(String(data.producto ?? ''));
    setStatus('sending');
    const { ok } = await submitLead('postulacion-producto', data);
    setStatus(ok ? 'done' : 'error');
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (status === 'done') {
    return (
      <div ref={topRef} className="pop-in surface-float border border-cbp-line p-8 sm:p-10 scroll-mt-28">
        <Icon name="check" className="w-9 h-9 text-cbp-green-dark" strokeWidth={2} />
        <h2 className="mt-6 font-heading font-extrabold text-3xl tracking-tight">Recibimos tu postulación{product ? `: ${product}` : ''}.</h2>
        <p className="mt-3 text-cbp-muted max-w-xl">Esto es lo que sigue:</p>
        <ol className="mt-6 space-y-4 max-w-xl">
          {[
            'Revisamos tu producto, el volumen disponible y el precio frente a lo que piden los compradores en Panamá.',
            'Si encaja, te escribimos para pedir ficha técnica y muestras.',
            'Te proponemos las condiciones para comercializarlo a través del CrossBorder Hub.',
          ].map((t, i) => (
            <li key={t} className="grid grid-cols-[2rem_1fr] gap-3">
              <span className="font-heading font-extrabold text-cbp-green-dark num">0{i + 1}</span>
              <span className="text-cbp-ink leading-relaxed">{t}</span>
            </li>
          ))}
        </ol>
        <a
          href={whatsappLink(`Hola, CrossBorder Partners. Acabo de postular mi producto${product ? ` (${product})` : ''} en el CrossBorder Hub.`)}
          target="_blank"
          rel="noopener"
          className="btn btn-ghost mt-8"
        >
          <Icon name="whatsapp" className="w-[18px] h-[18px] text-cbp-green-dark" />
          Avisar por WhatsApp
        </a>
      </div>
    );
  }

  return (
    <div ref={topRef} className="scroll-mt-28">
    <form onSubmit={handleSubmit} noValidate className="surface-float border border-cbp-line">
      {/* Pasos */}
      <ol className="grid grid-cols-3 border-b border-cbp-line">
        {STEPS.map((s, i) => (
          <li key={s} className={`relative px-4 sm:px-6 py-4 ${i > 0 ? 'border-l border-cbp-line' : ''}`}>
            <button
              type="button"
              onClick={() => i < step && setStep(i)}
              disabled={i > step}
              className="flex items-center gap-2.5 text-left disabled:cursor-default"
              aria-current={i === step ? 'step' : undefined}
            >
              <span
                className={`inline-flex h-5 shrink-0 items-center text-[0.86rem] font-semibold num transition-colors duration-300 ${
                  i < step ? 'text-cbp-green-dark' : i === step ? 'text-cbp-ink' : 'text-cbp-subtle'
                }`}
              >
                {i < step ? <Icon name="check" className="w-3.5 h-3.5" strokeWidth={2.6} /> : i + 1}
              </span>
              <span className={`hidden sm:block font-heading font-bold text-[0.88rem] ${i === step ? 'text-cbp-ink' : 'text-cbp-subtle'}`}>{s}</span>
            </button>
            <span
              className="absolute bottom-0 left-0 h-0.5 bg-cbp-green transition-transform duration-500 origin-left"
              style={{ width: '100%', transform: `scaleX(${i < step ? 1 : i === step ? 0.5 : 0})`, transitionTimingFunction: 'var(--ease-spring)' }}
            />
          </li>
        ))}
      </ol>

      <div className="p-6 sm:p-9">
        {/* Paso 1 */}
        <div ref={(el) => { stepRefs.current[0] = el; }} hidden={step !== 0} className={step === 0 ? 'fade-up' : ''}>
          <h2 className="font-heading font-extrabold text-2xl tracking-tight">Cuéntanos de tu empresa</h2>
          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <Field id="pa-empresa" label="Razón social">
              <input id="pa-empresa" name="empresa" required autoComplete="organization" className="field" placeholder="Nombre de la empresa" />
            </Field>
            <Field id="pa-nit" label="NIT" optional>
              <input id="pa-nit" name="nit" className="field" placeholder="900.000.000-0" />
            </Field>
            <Field id="pa-ciudad" label="Ciudad y departamento">
              <input id="pa-ciudad" name="ciudad" required className="field" placeholder="Ej. Pereira, Risaralda" />
            </Field>
            <Field id="pa-contacto" label="Nombre de contacto">
              <input id="pa-contacto" name="contacto" required autoComplete="name" className="field" placeholder="Tu nombre" />
            </Field>
            <Field id="pa-email" label="Correo">
              <input id="pa-email" name="email" type="email" required autoComplete="email" className="field" placeholder="nombre@empresa.com" />
            </Field>
            <Field id="pa-wa" label="WhatsApp">
              <input id="pa-wa" name="whatsapp" type="tel" required autoComplete="tel" className="field" placeholder="+57 300 000 0000" />
            </Field>
          </div>
        </div>

        {/* Paso 2 */}
        <div ref={(el) => { stepRefs.current[1] = el; }} hidden={step !== 1} className={step === 1 ? 'fade-up' : ''}>
          <h2 className="font-heading font-extrabold text-2xl tracking-tight">Cuéntanos de tu producto</h2>
          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <Field id="pa-producto" label="Nombre del producto">
              <input id="pa-producto" name="producto" required className="field" placeholder="Ej. Pulpa de maracuyá congelada" />
            </Field>
            <Field id="pa-cat" label="Categoría">
              <select id="pa-cat" name="categoria" required className="field" defaultValue="">
                <option value="" disabled>
                  Selecciona…
                </option>
                {CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </Field>
            <div className="sm:col-span-2">
              <Field id="pa-desc" label="Descripción breve" hint="Qué es, qué lo hace diferente y quién lo compra hoy.">
                <textarea id="pa-desc" name="descripcion" required rows={3} className="field resize-y" />
              </Field>
            </div>
            <Field id="pa-pres" label="Presentación" hint="Ej. caja de 12 unidades de 500 g.">
              <input id="pa-pres" name="presentacion" required className="field" />
            </Field>
            <Field id="pa-vida" label="Vida útil" optional>
              <input id="pa-vida" name="vida_util" className="field" placeholder="Ej. 12 meses" />
            </Field>
          </div>
          <fieldset className="mt-6">
            <legend className="field-label">Registros y certificaciones</legend>
            <div className="flex flex-wrap gap-2">
              {CERTS.map((c) => (
                <label key={c} className="choice !w-auto !py-2 !px-3.5 !rounded-[6px] has-[:checked]:!border-cbp-green has-[:checked]:!bg-cbp-green-soft text-[0.86rem] font-medium">
                  <input type="checkbox" name="certificaciones" value={c} className="accent-[#2BB04A]" />
                  {c}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-6">
            <legend className="field-label">¿Ya exportas?</legend>
            <div className="grid sm:grid-cols-3 gap-2">
              {['Sí, ya exporto', 'Lo intenté', 'Todavía no'].map((o, i) => (
                <label key={o} className="choice !py-3 has-[:checked]:!border-cbp-green has-[:checked]:!bg-cbp-green-soft text-[0.9rem] font-medium">
                  <input type="radio" name="exporta" value={o} required={i === 0} className="accent-[#2BB04A]" />
                  {o}
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        {/* Paso 3 */}
        <div ref={(el) => { stepRefs.current[2] = el; }} hidden={step !== 2} className={step === 2 ? 'fade-up' : ''}>
          <h2 className="font-heading font-extrabold text-2xl tracking-tight">Volumen y precio</h2>
          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <Field id="pa-vol" label="Volumen disponible al mes">
              <div className="flex gap-2">
                <input id="pa-vol" name="volumen_mensual" required inputMode="decimal" className="field" placeholder="Ej. 500" />
                <select name="volumen_unidad" className="field !w-36" aria-label="Unidad">
                  <option>cajas</option>
                  <option>unidades</option>
                  <option>kg</option>
                  <option>toneladas</option>
                </select>
              </div>
            </Field>
            <Field id="pa-min" label="Pedido mínimo" optional>
              <input id="pa-min" name="pedido_minimo" className="field" placeholder="Ej. 50 cajas" />
            </Field>
            <Field id="pa-precio" label="Precio por unidad o caja" hint="El precio al que vendes hoy. Si no sabes el de exportación, no hay problema.">
              <div className="flex gap-2">
                <input id="pa-precio" name="precio" required inputMode="decimal" className="field" placeholder="Ej. 45.000" />
                <select name="moneda" className="field !w-28" aria-label="Moneda">
                  <option>COP</option>
                  <option>USD</option>
                </select>
              </div>
            </Field>
            <Field id="pa-inco" label="Ese precio es…">
              <select id="pa-inco" name="condicion_precio" className="field">
                <option>En mi planta o bodega (EXW)</option>
                <option>En puerto colombiano (FOB)</option>
                <option>Puesto en Panamá</option>
                <option>No estoy seguro</option>
              </select>
            </Field>
            <div className="sm:col-span-2">
              <Field id="pa-link" label="Enlace a fotos o ficha técnica" optional hint="Google Drive, Dropbox, catálogo o redes sociales.">
                <input id="pa-link" name="enlace" type="url" className="field" placeholder="https://" />
              </Field>
            </div>
          </div>
          <label className="mt-6 flex items-start gap-3 text-[0.86rem] text-cbp-muted">
            <input type="checkbox" name="autorizacion" value="sí" required className="mt-1 accent-[#2BB04A]" />
            Autorizo a CrossBorder Partners a usar estos datos para evaluar mi producto y contactarme.
          </label>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-cbp-line px-6 sm:px-9 py-4">
        <button type="button" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="btn btn-ghost btn-sm disabled:opacity-40">
          <Icon name="arrowLeft" className="w-4 h-4" strokeWidth={2} />
          Atrás
        </button>
        <span className="text-[0.8rem] text-cbp-subtle num hidden sm:block">
          Paso {step + 1} de {STEPS.length}
        </span>
        {step < STEPS.length - 1 ? (
          <button type="button" onClick={next} className="btn btn-dark btn-sm">
            Continuar
            <Icon name="arrowRight" className="btn-arrow w-4 h-4" strokeWidth={2} />
          </button>
        ) : (
          <button type="submit" className="btn btn-primary btn-sm" disabled={status === 'sending'}>
            {status === 'sending' ? 'Enviando…' : 'Enviar postulación'}
            <Icon name="arrowRight" className="btn-arrow w-4 h-4" strokeWidth={2} />
          </button>
        )}
      </div>
      {status === 'error' && (
        <p className="px-6 sm:px-9 pb-5 text-[0.85rem] text-cbp-red" role="alert">
          No pudimos enviar la postulación. Intenta de nuevo o escríbenos por WhatsApp.
        </p>
      )}
    </form>
    </div>
  );
}
