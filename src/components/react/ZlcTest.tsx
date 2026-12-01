import { useMemo, useState } from 'react';
import Icon from './Icon';
import ServiceActions from './ServiceActions';
import EmailResult from './EmailResult';
import { ZLC_QUESTIONS, ZLC_VERDICTS, zlcFit, type Fit } from '../../data/zlc';
import { TOOLS } from '../../data/site';

const FIT_LIGHT: Record<Fit, string> = { green: 'light-green', amber: 'light-amber', red: 'light-red' };
const FIT_TEXT: Record<Fit, string> = { green: 'text-cbp-green-dark', amber: 'text-[#9A7410]', red: 'text-cbp-red' };
const TONE_ICON = { pro: 'check', neutral: 'minus', con: 'close' } as const;
const TONE_CLASS = { pro: 'text-cbp-green-dark', neutral: 'text-[#9A7410]', con: 'text-cbp-red' };

/** Mini-test de 4 preguntas: ¿te conviene operar desde la Zona Libre de Colón? */
export default function ZlcTest() {
  const [answers, setAnswers] = useState<(number | null)[]>(() => ZLC_QUESTIONS.map(() => null));
  const answeredCount = answers.filter((a) => a !== null).length;
  const complete = answeredCount === ZLC_QUESTIONS.length;

  const result = useMemo(() => {
    if (!complete) return null;
    const picked = ZLC_QUESTIONS.map((q, i) => q.options[answers[i]!]);
    const score = picked.reduce((a, o) => a + o.score, 0);
    const fit = zlcFit(score);
    return { score, fit, picked };
  }, [answers, complete]);

  const set = (qi: number, oi: number) => setAnswers((prev) => prev.map((a, i) => (i === qi ? oi : a)));

  return (
    <div className="grid lg:grid-cols-[1fr_1fr] gap-6 lg:gap-8 items-start">
      <div className="surface-raised p-6 sm:p-8">
        <div className="flex items-center justify-between text-[0.8rem]">
          <span className="font-heading font-bold num">
            {answeredCount} de {ZLC_QUESTIONS.length} respondidas
          </span>
          <span className="flex gap-1.5" aria-hidden="true">
            {ZLC_QUESTIONS.map((_, i) => (
              <span key={i} className={`h-1.5 w-8 rounded-full transition-colors duration-500 ${answers[i] !== null ? 'bg-cbp-green' : 'bg-cbp-line'}`} />
            ))}
          </span>
        </div>

        <div className="mt-6 space-y-8">
          {ZLC_QUESTIONS.map((q, qi) => (
            <fieldset key={q.id}>
              <legend className="flex items-baseline gap-3 font-heading font-bold text-lg tracking-tight text-cbp-ink">
                <span className="text-cbp-green-dark num">{qi + 1}.</span>
                {q.text}
              </legend>
              <div className="mt-3.5 grid gap-2" role="radiogroup" aria-label={q.text}>
                {q.options.map((o, oi) => (
                  <button key={o.label} type="button" role="radio" aria-checked={answers[qi] === oi} onClick={() => set(qi, oi)} className="choice !py-3">
                    <span className="choice__dot" aria-hidden="true" />
                    <span className="text-[0.93rem] font-medium leading-snug">{o.label}</span>
                  </button>
                ))}
              </div>
            </fieldset>
          ))}
        </div>
      </div>

      <div className="lg:sticky lg:top-24" aria-live="polite">
        {!result ? (
          <div className="rounded-[12px] border-2 border-dashed border-cbp-line bg-white/60 p-8 sm:p-10 text-center">
            <div className="mx-auto flex w-fit gap-3" aria-hidden="true">
              <span className="light light-off !h-5 !w-5" />
              <span className="light light-off !h-5 !w-5" />
              <span className="light light-off !h-5 !w-5" />
            </div>
            <p className="mt-5 font-heading font-extrabold text-xl tracking-tight">Tu resultado aparece aquí</p>
            <p className="mt-2 text-[0.92rem] text-cbp-muted">
              Responde las {ZLC_QUESTIONS.length} preguntas. Te faltan {ZLC_QUESTIONS.length - answeredCount}.
            </p>
          </div>
        ) : (
          <div key={result.fit + result.score} className="pop-in surface-float border border-cbp-line overflow-hidden">
            <div className="p-7 sm:p-8">
              <p className={`eyebrow flex items-center gap-2.5 ${FIT_TEXT[result.fit]}`}>
                <span className={`light ${FIT_LIGHT[result.fit]}`} aria-hidden="true" />
                {ZLC_VERDICTS[result.fit].label} · {result.score} de 12
              </p>
              <h2 className="mt-3 font-heading font-extrabold text-2xl sm:text-3xl tracking-tight leading-[1.08]">{ZLC_VERDICTS[result.fit].title}</h2>
              <p className="mt-3 text-cbp-muted leading-relaxed">{ZLC_VERDICTS[result.fit].text}</p>

              <p className="eyebrow text-cbp-subtle mt-7 mb-3">Por qué</p>
              <ul className="space-y-2.5">
                {result.picked.map((o) => (
                  <li key={o.label} className="flex gap-3 text-[0.9rem] leading-snug">
                    <Icon name={TONE_ICON[o.tone]} className={`mt-0.5 w-4 h-4 shrink-0 ${TONE_CLASS[o.tone]}`} strokeWidth={2.6} />
                    {o.why}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-cbp-line bg-cbp-paper p-6 sm:p-7">
              {result.fit === 'red' ? (
                <>
                  <p className="text-[0.9rem] text-cbp-muted mb-4">Calcula cuánto te costaría importar directo a Colombia:</p>
                  <a href={TOOLS.import.href} className="btn btn-dark">
                    Ir al estimador de importación
                    <Icon name="arrowRight" className="btn-arrow w-4 h-4" strokeWidth={2.2} />
                  </a>
                </>
              ) : (
                <ServiceActions
                  serviceId="07"
                  note={`Test Zona Libre de Colón: ${ZLC_VERDICTS[result.fit].label} (${result.score}/12)`}
                  scheduleLabel="Hablar del servicio 07"
                  waMessage={`Hola, CrossBorder Partners. Hice el test de la Zona Libre de Colón en su web y el resultado fue "${ZLC_VERDICTS[result.fit].label}" (${result.score}/12). Quiero evaluar operar desde la ZLC.`}
                />
              )}
              <div className="mt-6 pt-5 border-t border-cbp-line">
                <EmailResult
                  leadType="test-zona-libre"
                  summary={`Test ZLC: ${ZLC_VERDICTS[result.fit].label} (${result.score}/12)`}
                  details={Object.fromEntries(ZLC_QUESTIONS.map((q, i) => [q.text, q.options[answers[i]!].label]))}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
