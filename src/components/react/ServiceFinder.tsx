import { useEffect, useMemo, useState } from 'react';
import Icon from './Icon';
import { AREAS, SERVICES, SITUATIONS, serviceById, type ServiceArea, type ServiceId } from '../../data/services';
import { TOOLS } from '../../data/site';
import { durationLabel, priceLabel } from '../../lib/format';
import { scheduleService, whatsappLink } from '../../lib/contact';

const AREA_SHORT: Record<ServiceArea, string> = {
  exportar: 'Exportar',
  importar: 'Importar',
  panama: 'Vender o comprar en Panamá',
  zlc: 'Zona Libre de Colón',
};
const AREA_EVENT = 'cbp:finder-area';
const AREA_KEY = 'cbp:finder-area';

/**
 * "Encuentra tu servicio": la tabla "¿Cuál servicio necesito?" hecha interactiva.
 * 1) qué quieres hacer → 2) tu situación → servicio recomendado con botones listos.
 */
export default function ServiceFinder() {
  const [area, setArea] = useState<ServiceArea>('exportar');
  const [situationId, setSituationId] = useState('exp-listo');

  const options = useMemo(() => SITUATIONS.filter((s) => s.area === area), [area]);
  const situation = SITUATIONS.find((s) => s.id === situationId) ?? options[0];
  const service = serviceById(situation.service);
  const tool = service.tool ? TOOLS[service.tool] : null;
  const isBuyer = situation.audience === 'buyer';

  const chooseArea = (a: ServiceArea) => {
    setArea(a);
    setSituationId(SITUATIONS.find((s) => s.area === a)!.id);
  };

  // Atajos del hero ("Exportar", "Importar"…): llegan por evento o, si aún no hidrataba, por sessionStorage.
  useEffect(() => {
    const isArea = (v: unknown): v is ServiceArea => AREAS.some((a) => a.id === v);
    const pending = sessionStorage.getItem(AREA_KEY);
    if (isArea(pending)) chooseArea(pending);
    sessionStorage.removeItem(AREA_KEY);
    const onArea = (e: Event) => {
      const v = (e as CustomEvent).detail;
      if (isArea(v)) chooseArea(v);
      sessionStorage.removeItem(AREA_KEY);
    };
    window.addEventListener(AREA_EVENT, onArea);
    return () => window.removeEventListener(AREA_EVENT, onArea);
  }, []);

  const chooseService = (id: ServiceId) => {
    const s = SITUATIONS.find((x) => x.service === id && !x.audience)!;
    setArea(s.area);
    setSituationId(s.id);
    document.getElementById('finder-result')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const waMessage = isBuyer
    ? `Hola, CrossBorder Partners. Compro en Panamá y busco proveedores colombianos a través del CrossBorder Hub. ¿Me cuentan cómo abrir una cuenta mayorista?`
    : `Hola, CrossBorder Partners. Me interesa el servicio ${service.id} · ${service.name}. Mi situación: ${situation.label.charAt(0).toLowerCase()}${situation.label.slice(1)}. ¿Podemos hablar?`;

  return (
    <div>
      {/* ── Paso 1: área (pestañas) ── */}
      <div className="border-b border-cbp-line">
        <div className="-mb-px grid grid-cols-2 gap-x-5 sm:flex sm:gap-9" role="tablist" aria-label="¿Qué quieres hacer?">
          {AREAS.map((a) => {
            const on = area === a.id;
            return (
              <button
                key={a.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => chooseArea(a.id)}
                className={`shrink-0 text-left border-b-2 pb-3 sm:pb-4 pt-3 sm:pt-1 font-heading font-bold text-[1rem] sm:text-[1.08rem] tracking-tight transition-colors duration-200 cursor-pointer ${
                  on ? 'border-cbp-green text-cbp-ink' : 'border-transparent text-cbp-subtle hover:text-cbp-ink hover:border-cbp-line active:text-black'
                }`}
              >
                {AREA_SHORT[a.id]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid lg:grid-cols-[1fr_1.05fr] gap-10 lg:gap-16 items-start">
        {/* ── Paso 2: situación ── */}
        <fieldset>
          <legend className="text-[0.84rem] font-semibold text-cbp-subtle mb-3">¿Cuál es tu situación?</legend>
          <div className="border-t border-cbp-line" role="radiogroup" aria-label="Tu situación" key={area}>
            {options.map((s, i) => {
              const on = situation.id === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => {
                    setSituationId(s.id);
                    // En móvil el resultado queda debajo: lo traemos a la vista.
                    if (window.innerWidth < 1024) {
                      window.setTimeout(() => document.getElementById('finder-result')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
                    }
                  }}
                  className={`group fade-up flex w-full items-start gap-4 border-b border-cbp-line px-1 py-[1.1rem] text-left transition-colors duration-200 cursor-pointer hover:bg-cbp-paper active:bg-cbp-sand ${
                    on ? 'bg-cbp-paper' : ''
                  }`}
                  style={{ animationDelay: `${i * 40}ms` }}
                >
                  <span
                    className={`mt-[0.3rem] grid h-[1.05rem] w-[1.05rem] shrink-0 place-items-center rounded-full border-[1.5px] transition-colors duration-200 ${
                      on ? 'border-cbp-green-dark bg-cbp-green-dark' : 'border-[#9EA39E] group-hover:border-cbp-ink'
                    }`}
                    aria-hidden="true"
                  >
                    <span className={`h-[0.42rem] w-[0.42rem] rounded-full bg-white transition-transform duration-200 ${on ? 'scale-100' : 'scale-0'}`} />
                  </span>
                  <span className={`text-[1rem] leading-snug ${on ? 'font-semibold text-cbp-ink' : 'text-cbp-muted'}`}>{s.label}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* ── Resultado ── */}
        <div id="finder-result" className="scroll-mt-28 lg:sticky lg:top-28" aria-live="polite">
          <article key={situation.id} className="pop-in surface-raised">
            <div className="p-6 sm:p-8">
              <p className="text-[0.84rem] font-semibold text-cbp-green-dark">
                {isBuyer ? 'Para compradores · CrossBorder Hub' : `Servicio ${service.id} de 07`}
              </p>
              <h3 className="mt-2 font-heading font-extrabold text-[1.6rem] sm:text-[1.9rem] leading-[1.1] tracking-tight text-cbp-ink">{service.name}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-cbp-muted">
                {isBuyer ? 'Abre tu cuenta mayorista, arma tu pedido de productos colombianos y recibe tu cotización.' : service.summary}
              </p>

              <p className="mt-7 text-[0.84rem] font-semibold text-cbp-ink">Qué incluye</p>
              <ul className="mt-3 space-y-2.5">
                {service.includes.map((item) => (
                  <li key={item} className="flex gap-3 text-[0.92rem] leading-snug text-cbp-ink">
                    <Icon name="check" className="mt-[0.15rem] w-4 h-4 shrink-0 text-cbp-green-dark" strokeWidth={2.4} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <dl className="grid grid-cols-2 border-y border-cbp-line">
              <div className="px-6 sm:px-8 py-4">
                <dt className="text-[0.78rem] text-cbp-subtle">Duración</dt>
                <dd className="mt-0.5 font-heading font-bold text-[1.05rem] text-cbp-ink">{durationLabel(service.duration)}</dd>
              </div>
              <div className="px-6 sm:px-8 py-4 border-l border-cbp-line">
                <dt className="text-[0.78rem] text-cbp-subtle">Precio</dt>
                <dd className="mt-0.5 font-heading font-bold text-[1.05rem] text-cbp-ink num">{priceLabel(service.priceFrom)}</dd>
              </div>
            </dl>

            <div className="p-6 sm:px-8 sm:py-7">
              <div className="flex flex-wrap gap-2.5">
                {isBuyer ? (
                  <a href={TOOLS.hub.href} className="btn btn-primary flex-1 sm:flex-none">
                    Abrir cuenta mayorista
                  </a>
                ) : (
                  <button type="button" className="btn btn-primary flex-1 sm:flex-none" onClick={() => scheduleService(service.id, `Situación: ${situation.label}`)}>
                    Agendar este servicio
                  </button>
                )}
                <a href={whatsappLink(waMessage)} target="_blank" rel="noopener" className="btn btn-ghost flex-1 sm:flex-none">
                  <Icon name="whatsapp" className="w-[18px] h-[18px] text-cbp-green-dark" />
                  WhatsApp
                </a>
              </div>

              {tool && !isBuyer && (
                <p className="mt-5 text-[0.88rem] text-cbp-muted">
                  ¿Aún no estás seguro?{' '}
                  <a href={tool.href} className="link-arrow">
                    Prueba gratis: {tool.title}
                    <Icon name="arrowRight" className="w-4 h-4" strokeWidth={2} />
                  </a>
                </p>
              )}
            </div>
          </article>
        </div>
      </div>

      {/* ── Los 7 servicios de un vistazo ── */}
      <div className="mt-20 lg:mt-28">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <h3 className="font-heading font-extrabold text-2xl sm:text-[1.75rem] tracking-tight text-cbp-ink">Los 7 servicios de un vistazo</h3>
          <p className="text-[0.84rem] text-cbp-subtle">Elige uno para ver su detalle.</p>
        </div>

        <table className="table-clean hidden md:table">
          <thead>
            <tr>
              <th className="w-16">N.º</th>
              <th>Servicio</th>
              <th className="w-40">Duración</th>
              <th className="w-52">Precio</th>
              <th className="w-12">
                <span className="sr-only">Ver</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {SERVICES.map((s) => {
              const selected = s.id === service.id;
              return (
                <tr
                  key={s.id}
                  className={`group cursor-pointer transition-colors duration-200 ${selected ? 'bg-cbp-green-soft' : 'hover:bg-cbp-paper'}`}
                  onClick={() => chooseService(s.id)}
                >
                  <td className="font-heading font-bold text-cbp-subtle num">{s.id}</td>
                  <td>
                    <button
                      type="button"
                      className={`text-left font-heading font-bold text-[1.02rem] tracking-tight rounded-sm ${selected ? 'text-cbp-green-dark' : 'text-cbp-ink'}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        chooseService(s.id);
                      }}
                    >
                      {s.name}
                    </button>
                    <p className="text-[0.84rem] text-cbp-subtle leading-snug mt-1 max-w-xl">{s.summary}</p>
                  </td>
                  <td className="text-cbp-muted text-[0.88rem]">{durationLabel(s.duration)}</td>
                  <td className={`text-[0.88rem] num ${s.priceFrom ? 'font-semibold text-cbp-ink' : 'text-cbp-subtle'}`}>{priceLabel(s.priceFrom)}</td>
                  <td>
                    <Icon
                      name="arrowRight"
                      className={`w-4 h-4 mt-1 transition-transform duration-300 group-hover:translate-x-1 ${selected ? 'text-cbp-green-dark' : 'text-cbp-subtle'}`}
                      strokeWidth={2}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Móvil: lista */}
        <ul className="md:hidden border-t border-cbp-ink">
          {SERVICES.map((s) => (
            <li key={s.id} className="border-b border-cbp-line">
              <button
                type="button"
                onClick={() => chooseService(s.id)}
                className={`w-full text-left flex gap-4 px-1 py-4 transition-colors active:bg-cbp-sand ${s.id === service.id ? 'bg-cbp-green-soft' : ''}`}
              >
                <span className="font-heading font-bold text-cbp-subtle num">{s.id}</span>
                <span className="flex-1">
                  <span className="block font-heading font-bold text-cbp-ink leading-snug">{s.name}</span>
                  <span className="block text-[0.82rem] text-cbp-subtle mt-1">
                    {durationLabel(s.duration)} · {priceLabel(s.priceFrom)}
                  </span>
                </span>
                <Icon name="arrowRight" className="w-4 h-4 mt-1 text-cbp-subtle" strokeWidth={2} />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
