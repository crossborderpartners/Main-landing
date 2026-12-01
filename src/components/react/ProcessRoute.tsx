import { useRef, useState, type KeyboardEvent } from 'react';
import Icon from './Icon';
import type { RouteTrack } from '../../data/processes';
import { serviceById } from '../../data/services';

interface Props {
  tracks: RouteTrack[];
  /** Texto del enlace al servicio de cada paso. */
  serviceLabel?: string;
}

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Ruta paso a paso: lista de etapas a la izquierda y el detalle a la derecha.
 * Con más de una ruta (p. ej. productor / comprador) muestra un selector arriba.
 */
export default function ProcessRoute({ tracks, serviceLabel = 'Te acompañamos con' }: Props) {
  const [trackIdx, setTrackIdx] = useState(0);
  const [step, setStep] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const track = tracks[trackIdx];
  const steps = track.steps;
  const current = steps[step];
  const service = current.service ? serviceById(current.service) : null;

  const go = (i: number) => setStep(Math.max(0, Math.min(steps.length - 1, i)));

  // Flechas del teclado entre etapas (patrón de pestañas).
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const next = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? i - 1 : null;
    if (next === null) return;
    e.preventDefault();
    const n = Math.max(0, Math.min(steps.length - 1, next));
    go(n);
    listRef.current?.querySelectorAll<HTMLButtonElement>('[role=tab]')[n]?.focus();
  };

  return (
    <div>
      {tracks.length > 1 && (
        <div className="mb-10 inline-flex rounded-[6px] border border-cbp-ink p-1" role="group" aria-label="Elige tu ruta">
          {tracks.map((t, i) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={i === trackIdx}
              onClick={() => {
                setTrackIdx(i);
                setStep(0);
              }}
              className={`rounded-[4px] px-4 sm:px-5 py-2.5 text-[0.9rem] font-semibold transition-colors duration-200 cursor-pointer ${
                i === trackIdx ? 'bg-cbp-ink text-white' : 'text-cbp-ink hover:bg-cbp-paper active:bg-cbp-sand'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      )}

      <div className="grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] gap-8 lg:gap-14 items-start">
        {/* Etapas */}
        <div ref={listRef} role="tablist" aria-orientation="vertical" aria-label={track.label}>
          {/* Móvil: números */}
          <div className="lg:hidden grid gap-1.5" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
            {steps.map((s, i) => (
              <button
                key={s.title}
                type="button"
                onClick={() => go(i)}
                aria-label={`Paso ${i + 1}: ${s.title}`}
                aria-current={i === step ? 'step' : undefined}
                className={`h-11 rounded-[4px] border text-[0.85rem] font-semibold num transition-colors duration-200 ${
                  i === step ? 'border-cbp-ink bg-cbp-ink text-white' : i < step ? 'border-cbp-green bg-cbp-green-soft text-cbp-green-dark' : 'border-cbp-line bg-white text-cbp-subtle active:bg-cbp-paper'
                }`}
              >
                {pad(i + 1)}
              </button>
            ))}
          </div>

          {/* Escritorio: lista completa */}
          <ol className="hidden lg:block border-t border-cbp-ink">
            {steps.map((s, i) => {
              const on = i === step;
              return (
                <li key={s.title} className="border-b border-cbp-line">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={on}
                    tabIndex={on ? 0 : -1}
                    onClick={() => go(i)}
                    onKeyDown={(e) => onKey(e, i)}
                    className={`group relative grid w-full grid-cols-[3rem_1fr_auto] items-start gap-2 py-4 pl-4 pr-3 text-left transition-colors duration-200 cursor-pointer ${
                      on ? 'bg-cbp-paper' : 'hover:bg-cbp-paper active:bg-cbp-sand'
                    }`}
                  >
                    <span className={`absolute left-0 top-0 bottom-0 w-[3px] origin-top bg-cbp-green transition-transform duration-300 ${on ? 'scale-y-100' : 'scale-y-0 group-hover:scale-y-50'}`} />
                    <span className={`pt-0.5 text-[0.85rem] font-semibold num ${on ? 'text-cbp-green-dark' : i < step ? 'text-cbp-green-dark/70' : 'text-cbp-subtle'}`}>{pad(i + 1)}</span>
                    <span>
                      <span className={`block font-heading font-bold text-[1.05rem] tracking-tight transition-colors duration-200 ${on ? 'text-cbp-ink' : 'text-cbp-ink/80 group-hover:text-cbp-green-dark'}`}>
                        {s.title}
                      </span>
                      <span className="mt-0.5 block text-[0.85rem] leading-snug text-cbp-subtle">{s.short}</span>
                    </span>
                    <Icon
                      name="arrowRight"
                      className={`mt-1 w-4 h-4 transition-[transform,opacity] duration-300 ${on ? 'opacity-100 text-cbp-green-dark' : 'opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-cbp-subtle'}`}
                      strokeWidth={2}
                    />
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Detalle */}
        <div className="lg:sticky lg:top-28" aria-live="polite">
          <article key={`${track.id}-${step}`} className="pop-in surface-raised" role="tabpanel">
            <div className="p-6 sm:p-9">
              <div className="flex items-center justify-between gap-4">
                <p className="text-[0.84rem] font-semibold text-cbp-green-dark num">
                  Paso {pad(step + 1)} de {pad(steps.length)}
                </p>
                <div className="flex h-1.5 w-28 overflow-hidden rounded-[2px] bg-cbp-line" aria-hidden="true">
                  <span className="h-full bg-cbp-green transition-[width] duration-500" style={{ width: `${((step + 1) / steps.length) * 100}%` }} />
                </div>
              </div>
              <h3 className="mt-3 font-heading font-extrabold text-[1.6rem] sm:text-[2rem] leading-[1.1] tracking-tight text-cbp-ink">{current.title}</h3>
              <p className="mt-4 text-[1rem] leading-relaxed text-cbp-muted">{current.text}</p>

              <ul className="mt-6 space-y-2.5 border-t border-cbp-line pt-5">
                {current.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[0.94rem] leading-snug text-cbp-ink">
                    <Icon name="check" className="mt-[0.15rem] w-4 h-4 shrink-0 text-cbp-green-dark" strokeWidth={2.4} />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-cbp-line px-6 sm:px-9 py-5">
              {service ? (
                <p className="text-[0.88rem] text-cbp-muted">
                  {serviceLabel}{' '}
                  <a href={`/servicios#servicio-${service.id}`} className="link-arrow">
                    {service.id} · {service.name.split(' · ')[0]}
                    <Icon name="arrowRight" className="w-4 h-4" strokeWidth={2} />
                  </a>
                </p>
              ) : (
                <span />
              )}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(step - 1)}
                  disabled={step === 0}
                  aria-label="Paso anterior"
                  className="grid h-10 w-10 place-items-center rounded-[6px] border border-cbp-line text-cbp-ink transition-colors duration-200 hover:border-cbp-ink hover:bg-cbp-ink hover:text-white active:bg-black disabled:pointer-events-none disabled:opacity-35 cursor-pointer"
                >
                  <Icon name="arrowLeft" className="w-4 h-4" strokeWidth={2} />
                </button>
                <button
                  type="button"
                  onClick={() => go(step + 1)}
                  disabled={step === steps.length - 1}
                  aria-label="Paso siguiente"
                  className="grid h-10 w-10 place-items-center rounded-[6px] border border-cbp-ink bg-cbp-ink text-white transition-colors duration-200 hover:border-cbp-green hover:bg-cbp-green hover:text-black active:bg-cbp-green-dark disabled:pointer-events-none disabled:opacity-35 cursor-pointer"
                >
                  <Icon name="arrowRight" className="w-4 h-4" strokeWidth={2} />
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
