import { useEffect, useMemo, useRef, useState } from 'react';
import Icon from './Icon';
import ServiceActions from './ServiceActions';
import EmailResult from './EmailResult';
import { AREA_LABELS, QUESTIONS, VERDICTS, areaLight, overallLight, type AreaId, type Light } from '../../data/export-check';
import { serviceById } from '../../data/services';
import { durationLabel, priceLabel } from '../../lib/format';

const LIGHT_CLASS: Record<Light, string> = { green: 'light-green', amber: 'light-amber', red: 'light-red' };
const LIGHT_TEXT: Record<Light, string> = { green: 'text-cbp-green-dark', amber: 'text-[#9A7410]', red: 'text-cbp-red' };
const LAMP_ON: Record<Light, string> = {
  green: 'bg-cbp-green',
  amber: 'bg-cbp-amber',
  red: 'bg-cbp-red',
};

export default function ExportPrecheck() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => QUESTIONS.map(() => null));
  const advanceTimer = useRef<number | undefined>(undefined);
  const topRef = useRef<HTMLDivElement>(null);
  const done = step >= QUESTIONS.length;

  useEffect(() => () => window.clearTimeout(advanceTimer.current), []);

  const choose = (qi: number, oi: number) => {
    setAnswers((prev) => prev.map((a, i) => (i === qi ? oi : a)));
    window.clearTimeout(advanceTimer.current);
    advanceTimer.current = window.setTimeout(() => setStep((s) => Math.min(s + 1, QUESTIONS.length)), 320);
  };

  const result = useMemo(() => {
    if (!done) return null;
    const scores = QUESTIONS.map((q, i) => q.options[answers[i] ?? 0].score);
    const points = scores.reduce<number>((a, b) => a + b, 0);
    const areas = (Object.keys(AREA_LABELS) as AreaId[]).map((id) => {
      const idx = QUESTIONS.map((q, i) => (q.area === id ? i : -1)).filter((i) => i >= 0);
      const sum = idx.reduce((a, i) => a + scores[i], 0);
      const max = idx.length * 2;
      return { id, label: AREA_LABELS[id], sum, max, light: areaLight(sum / idx.length) };
    });
    const light = overallLight(points, QUESTIONS.length * 2, areas.some((a) => a.light === 'red'));
    const advice = QUESTIONS.map((q, i) => ({ q, score: scores[i] }))
      .filter((x) => x.score < 2)
      .sort((a, b) => a.score - b.score);
    return { points, max: QUESTIONS.length * 2, areas, light, advice };
  }, [done, answers]);

  // Al terminar, llevar la vista al inicio del resultado.
  useEffect(() => {
    if (result) topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [result]);

  const restart = () => {
    setAnswers(QUESTIONS.map(() => null));
    setStep(0);
  };

  const diag = serviceById('01');

  /* ───────── Resultado ───────── */
  if (done && result) {
    const v = VERDICTS[result.light];
    const note = `Pre-diagnóstico de exportación: ${v.label.toUpperCase()} (${result.points}/${result.max})`;
    return (
      <div ref={topRef} className="scroll-mt-28 space-y-5">
        <div className="pop-in surface-float border border-cbp-line overflow-hidden grid md:grid-cols-[13rem_1fr]">
          {/* Semáforo */}
          <div className="bg-cbp-night grain flex md:flex-col items-center justify-center gap-4 md:gap-5 p-7">
            {(['red', 'amber', 'green'] as Light[]).map((l) => (
              <span
                key={l}
                className={`h-12 w-12 md:h-16 md:w-16 rounded-full transition-colors duration-500 ${
                  result.light === l ? LAMP_ON[l] : 'bg-white/10'
                }`}
                style={{ transitionTimingFunction: 'var(--ease-bounce)' }}
                aria-hidden="true"
              />
            ))}
          </div>
          <div className="p-7 sm:p-9">
            <p className={`eyebrow ${LIGHT_TEXT[result.light]}`}>
              Resultado: {v.label} · {result.points} de {result.max} puntos
            </p>
            <h2 className="mt-3 font-heading font-extrabold text-3xl sm:text-4xl tracking-tight leading-[1.05]">{v.title}</h2>
            <p className="mt-3 text-cbp-muted leading-relaxed max-w-xl">{v.text}</p>

            <ul className="mt-7 grid sm:grid-cols-2 gap-x-8 border-t border-cbp-line">
              {result.areas.map((a) => (
                <li key={a.id} className="flex items-center gap-3 border-b border-cbp-line py-3">
                  <span className={`light ${LIGHT_CLASS[a.light]}`} aria-hidden="true" />
                  <span className="flex-1 text-[0.88rem] font-heading font-semibold leading-snug">{a.label}</span>
                  <span className="text-[0.8rem] text-cbp-subtle num">
                    {a.sum}/{a.max}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-5">
          {result.advice.length > 0 ? (
            <div className="surface p-7 sm:p-8 fade-up">
              <h3 className="font-heading font-extrabold text-xl tracking-tight">Qué revisar primero</h3>
              <ol className="mt-5 space-y-4">
                {result.advice.map(({ q, score }, i) => (
                  <li key={q.id} className="grid grid-cols-[1.75rem_1fr] gap-3">
                    <span className={`font-heading font-bold text-[1.05rem] leading-6 num ${score === 0 ? 'text-cbp-red' : 'text-[#9A7410]'}`}>
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-[0.8rem] font-semibold text-cbp-subtle">{AREA_LABELS[q.area]}</p>
                      <p className="mt-1 text-[0.92rem] leading-relaxed text-cbp-ink">{q.advice}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ) : (
            <div className="surface p-7 sm:p-8 fade-up">
              <h3 className="font-heading font-extrabold text-xl tracking-tight">Sin brechas a la vista</h3>
              <p className="mt-3 text-cbp-muted">Respondiste lo mejor posible en todas las áreas. El siguiente paso es validar con datos reales: mercado, requisitos y precio.</p>
            </div>
          )}

          <div className="self-start rounded-[6px] bg-cbp-night text-white p-7 sm:p-8 fade-up on-dark" style={{ animationDelay: '0.1s' }}>
            <p className="eyebrow text-cbp-bright">Siguiente paso · Servicio {diag.id}</p>
            <p className="mt-3 font-heading font-extrabold text-2xl tracking-tight">{diag.name}</p>
            <p className="mt-2 text-white/70 text-[0.92rem] leading-relaxed">
              Convertimos este pre-diagnóstico en un informe completo con tu producto real: viabilidad, cumplimiento, costos y conclusiones.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[0.9rem]">
              <span className="inline-flex items-center gap-2 font-heading font-bold text-cbp-bright">
                <Icon name="tag" className="w-4 h-4" /> {priceLabel(diag.priceFrom)}
              </span>
              <span className="inline-flex items-center gap-2 font-heading font-bold">
                <Icon name="clock" className="w-4 h-4 text-cbp-bright" /> {durationLabel(diag.duration)}
              </span>
            </div>
            <div className="mt-6">
              <ServiceActions
                serviceId={diag.id}
                note={note}
                tone="dark"
                scheduleLabel="Agendar diagnóstico"
                waMessage={`Hola, CrossBorder Partners. Hice el pre-diagnóstico de exportación en su web y mi resultado fue ${v.label.toUpperCase()} (${result.points}/${result.max}). Me interesa el Diagnóstico Exportador.`}
              />
            </div>
            <a href="/exportar#muestra" className="link-arrow mt-5 text-[0.88rem]">
              Ver una muestra del informe
              <Icon name="arrowRight" className="w-4 h-4" strokeWidth={2.2} />
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 surface p-5 sm:px-7">
          <EmailResult
            leadType="pre-diagnostico-exportacion"
            summary={note}
            details={Object.fromEntries(QUESTIONS.map((q, i) => [q.text, q.options[answers[i] ?? 0].label]))}
          />
          <button type="button" onClick={restart} className="btn btn-ghost btn-sm">
            <Icon name="arrowLeft" className="w-4 h-4" strokeWidth={2} />
            Repetir el test
          </button>
        </div>
      </div>
    );
  }

  /* ───────── Preguntas ───────── */
  const q = QUESTIONS[step];
  const answered = answers[step];
  return (
    <div ref={topRef} className="surface-float border border-cbp-line scroll-mt-28">
      <div className="px-6 sm:px-9 pt-6 sm:pt-8">
        <div className="flex items-center justify-between gap-4 text-[0.8rem]">
          <span className="font-heading font-bold text-cbp-ink num">
            Pregunta {step + 1} de {QUESTIONS.length}
          </span>
          <span className="text-cbp-subtle">{AREA_LABELS[q.area]}</span>
        </div>
        <div className="mt-3 grid gap-1.5" style={{ gridTemplateColumns: `repeat(${QUESTIONS.length}, 1fr)` }} aria-hidden="true">
          {QUESTIONS.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-colors duration-500 ${i < step ? 'bg-cbp-green' : i === step ? 'bg-cbp-ink' : 'bg-cbp-line'}`}
            />
          ))}
        </div>
      </div>

      <fieldset key={q.id} className="px-6 sm:px-9 pt-8 pb-7 fade-up">
        <legend className="font-heading font-extrabold text-2xl sm:text-[1.75rem] leading-tight tracking-tight text-cbp-ink">{q.text}</legend>
        {q.hint && <p className="mt-2 text-[0.9rem] text-cbp-subtle">{q.hint}</p>}
        <div className="mt-6 grid gap-2.5" role="radiogroup" aria-label={q.text}>
          {q.options.map((o, oi) => (
            <button
              key={o.label}
              type="button"
              role="radio"
              aria-checked={answered === oi}
              onClick={() => choose(step, oi)}
              className="choice !py-4"
            >
              <span className="choice__dot" aria-hidden="true" />
              <span className="text-[0.98rem] font-medium leading-snug">{o.label}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <div className="flex items-center justify-between gap-4 border-t border-cbp-line px-6 sm:px-9 py-4">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="btn btn-ghost btn-sm disabled:opacity-40"
        >
          <Icon name="arrowLeft" className="w-4 h-4" strokeWidth={2} />
          Atrás
        </button>
        <button type="button" onClick={() => setStep((s) => s + 1)} disabled={answered === null} className="btn btn-dark btn-sm">
          {step === QUESTIONS.length - 1 ? 'Ver mi semáforo' : 'Siguiente'}
          <Icon name="arrowRight" className="btn-arrow w-4 h-4" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
