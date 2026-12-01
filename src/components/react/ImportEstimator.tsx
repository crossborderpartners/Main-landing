import { useEffect, useMemo, useState } from 'react';
import Icon from './Icon';
import ServiceActions from './ServiceActions';
import EmailResult from './EmailResult';
import {
  CATEGORIES,
  FALLBACK_TRM,
  MODES,
  ORIGINS,
  TRM_API,
  estimate,
  type CategoryId,
  type ModeId,
  type OriginId,
} from '../../data/import-costs';
import { serviceById } from '../../data/services';
import { formatCOP, formatMillions, formatNumber, priceLabel } from '../../lib/format';

const SEG_COLORS: Record<string, string> = {
  fob: '#1B7A33',
  flete: '#2BB04A',
  arancel: '#C9A635',
  iva: '#101210',
  destino: '#9AA09A',
};

const short = (v: number) => (v >= 1_000_000 ? `$ ${formatMillions(v)}` : formatCOP(v));
/** Acepta "10.000", "10000", "3,5", "3.5" y "3.495,77". */
const toNum = (s: string) => {
  let t = String(s).trim().replace(/\s|\$|US/g, '');
  if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
  else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
  const n = Number(t);
  return Number.isFinite(n) && n > 0 ? n : 0;
};

export default function ImportEstimator() {
  const [fob, setFob] = useState('10.000');
  const [category, setCategory] = useState<CategoryId>('consumo');
  const [origin, setOrigin] = useState<OriginId>('asia');
  const [fta, setFta] = useState<'si' | 'no' | 'nose'>('nose');
  const [mode, setMode] = useState<ModeId>('lcl');
  const [kg, setKg] = useState('800');
  const [m3, setM3] = useState('3');
  const [units, setUnits] = useState('');
  const [trm, setTrm] = useState(formatNumber(FALLBACK_TRM));
  const [trmInfo, setTrmInfo] = useState<{ status: 'loading' | 'ok' | 'fallback'; date?: string }>({ status: 'loading' });

  // TRM del día (datos abiertos de la Superintendencia Financiera).
  useEffect(() => {
    const ctrl = new AbortController();
    fetch(TRM_API, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((rows: { valor: string; vigenciadesde: string }[]) => {
        const v = Number(rows?.[0]?.valor);
        if (!v) throw new Error();
        setTrm(String(Math.round(v * 100) / 100).replace('.', ','));
        setTrmInfo({ status: 'ok', date: rows[0].vigenciadesde.slice(0, 10) });
      })
      .catch(() => setTrmInfo({ status: 'fallback' }));
    return () => ctrl.abort();
  }, []);

  const originInfo = ORIGINS.find((o) => o.id === origin)!;
  const fobUSD = toNum(fob);
  const trmNum = toNum(trm) || FALLBACK_TRM;

  const r = useMemo(
    () =>
      fobUSD > 0
        ? estimate({ fobUSD, origin, mode, category, weightKg: toNum(kg), volumeM3: toNum(m3), fta, trm: trmNum, units: toNum(units) })
        : null,
    [fobUSD, origin, mode, category, kg, m3, fta, trmNum, units],
  );

  const s04 = serviceById('04');
  const summary = r
    ? `Estimado de importación: ${short(r.total[0])} – ${short(r.total[1])} (FOB US$ ${formatNumber(fobUSD)}, ${originInfo.label}, ${MODES.find((m) => m.id === mode)!.label})`
    : '';

  const mid = r ? r.lines.map((l) => ({ ...l, v: (l.min + l.max) / 2 })) : [];
  const midTotal = mid.reduce((a, l) => a + l.v, 0);

  return (
    <div className="grid lg:grid-cols-[1fr_1.05fr] gap-6 lg:gap-8 items-start">
      {/* ───── Datos ───── */}
      <form className="surface-raised p-6 sm:p-8 space-y-7" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label htmlFor="ie-fob" className="field-label">
            Valor de la mercancía (FOB, en dólares)
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-heading font-bold text-cbp-subtle">US$</span>
            <input id="ie-fob" inputMode="decimal" value={fob} onChange={(e) => setFob(e.target.value)} className="field !pl-14 font-heading font-bold text-lg num" />
          </div>
          <p className="field-hint">Lo que le pagas al proveedor, sin flete ni seguro.</p>
        </div>

        <div>
          <label htmlFor="ie-cat" className="field-label">
            ¿Qué vas a importar?
          </label>
          <select id="ie-cat" value={category} onChange={(e) => setCategory(e.target.value as CategoryId)} className="field">
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <fieldset>
          <legend className="field-label">¿Desde dónde?</legend>
          <div className="flex flex-wrap gap-2">
            {ORIGINS.map((o) => (
              <button
                key={o.id}
                type="button"
                aria-pressed={origin === o.id}
                onClick={() => setOrigin(o.id)}
                className="choice !w-auto !py-2 !px-3.5 !rounded-[6px] text-[0.86rem] font-medium"
              >
                {o.label}
              </button>
            ))}
          </div>
          {originInfo.note && <p className="field-hint">{originInfo.note}</p>}
        </fieldset>

        {originInfo.hasFta && (
          <fieldset className="fade-up">
            <legend className="field-label">¿Tu proveedor entrega certificado de origen?</legend>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  ['si', 'Sí'],
                  ['no', 'No'],
                  ['nose', 'No sé'],
                ] as const
              ).map(([v, label]) => (
                <button key={v} type="button" aria-pressed={fta === v} onClick={() => setFta(v)} className="choice justify-center !py-2.5 font-heading font-bold text-[0.9rem]">
                  {label}
                </button>
              ))}
            </div>
            <p className="field-hint">Con certificado de origen, el TLC puede bajar el arancel hasta 0 %.</p>
          </fieldset>
        )}

        <fieldset>
          <legend className="field-label">Transporte</legend>
          <div className="grid sm:grid-cols-3 gap-2">
            {MODES.map((m) => (
              <button key={m.id} type="button" aria-pressed={mode === m.id} onClick={() => setMode(m.id)} className="choice flex-col !gap-1 !p-3.5">
                <span className="font-heading font-bold text-[0.9rem] leading-tight">{m.label}</span>
                <span className="text-[0.74rem] leading-snug text-cbp-subtle">{m.hint}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="ie-kg" className="field-label">
              Peso bruto (kg)
            </label>
            <input id="ie-kg" inputMode="decimal" value={kg} onChange={(e) => setKg(e.target.value)} className="field num" />
          </div>
          <div>
            <label htmlFor="ie-m3" className="field-label">
              Volumen (m³)
            </label>
            <input id="ie-m3" inputMode="decimal" value={m3} onChange={(e) => setM3(e.target.value)} className="field num" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="ie-units" className="field-label">
              Unidades <span className="font-normal text-cbp-subtle">(opcional)</span>
            </label>
            <input id="ie-units" inputMode="numeric" value={units} onChange={(e) => setUnits(e.target.value)} placeholder="Ej. 500" className="field num" />
          </div>
          <div>
            <label htmlFor="ie-trm" className="field-label">
              TRM (COP por dólar)
            </label>
            <input id="ie-trm" inputMode="decimal" value={trm} onChange={(e) => setTrm(e.target.value)} className="field num" />
          </div>
        </div>
        <p className="field-hint -mt-4">
          {trmInfo.status === 'loading' && 'Consultando la TRM del día…'}
          {trmInfo.status === 'ok' && `TRM vigente del ${trmInfo.date} (Superintendencia Financiera). Puedes cambiarla.`}
          {trmInfo.status === 'fallback' && 'No pudimos consultar la TRM del día: usamos un valor de referencia. Puedes cambiarlo.'}
        </p>
      </form>

      {/* ───── Resultado ───── */}
      <div className="lg:sticky lg:top-24 space-y-4" aria-live="polite">
        <div className="surface-float border border-cbp-line overflow-hidden">
          <div className="relative bg-cbp-night text-white px-6 sm:px-8 pt-7 pb-8 overflow-hidden">
            <p className="relative eyebrow text-cbp-bright">Costo estimado puesto en tu bodega</p>
            {r ? (
              <>
                <p className="relative mt-3 font-heading font-extrabold text-4xl sm:text-5xl tracking-tight leading-none num">
                  {short(r.total[0])} <span className="font-light text-white/50">–</span> {short(r.total[1])}
                </p>
                <p className="relative mt-3 text-[0.88rem] text-white/65 num">
                  {formatCOP(r.total[0])} a {formatCOP(r.total[1])} · entre {r.factor[0].toFixed(2).replace('.', ',')}× y {r.factor[1].toFixed(2).replace('.', ',')}× el
                  valor de tu mercancía
                </p>
              </>
            ) : (
              <p className="relative mt-3 text-white/70">Escribe el valor de la mercancía para ver el rango.</p>
            )}
          </div>

          {r && (
            <div className="px-6 sm:px-8 py-6">
              {/* Barra de composición (punto medio) */}
              <div className="flex h-3 overflow-hidden rounded-[2px]" aria-hidden="true">
                {mid.map((l) => (
                  <span
                    key={l.key}
                    className="h-full transition-[flex-grow] duration-700"
                    style={{ flexGrow: Math.max(l.v / midTotal, 0.001), background: SEG_COLORS[l.key], transitionTimingFunction: 'var(--ease-spring)' }}
                  />
                ))}
              </div>

              <table className="mt-5 w-full text-[0.88rem]">
                <thead className="sr-only">
                  <tr>
                    <th>Concepto</th>
                    <th>Mínimo</th>
                    <th>Máximo</th>
                  </tr>
                </thead>
                <tbody>
                  {r.lines.map((l) => (
                    <tr key={l.key} className="border-b border-cbp-line last:border-0">
                      <td className="py-2.5 pr-3">
                        <span className="flex items-center gap-2.5">
                          <span className="h-2.5 w-2.5 shrink-0 rounded-sm" style={{ background: SEG_COLORS[l.key] }} />
                          <span className="leading-snug">{l.label}</span>
                        </span>
                      </td>
                      <td className="py-2.5 text-right whitespace-nowrap num font-medium">
                        {l.min === l.max ? short(l.min) : `${short(l.min)} – ${short(l.max)}`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <dl className="mt-5 grid sm:grid-cols-2 gap-3">
                <div className="rounded-[6px] bg-cbp-paper p-4">
                  <dt className="text-[0.74rem] text-cbp-subtle leading-snug">Si eres responsable de IVA y lo descuentas</dt>
                  <dd className="mt-1 font-heading font-bold num">
                    {short(r.totalWithoutIva[0])} – {short(r.totalWithoutIva[1])}
                  </dd>
                </div>
                <div className="rounded-[6px] bg-cbp-paper p-4">
                  <dt className="text-[0.74rem] text-cbp-subtle leading-snug">{!r.perUnit && r.containers ? 'Contenedores estimados' : 'Costo por unidad'}</dt>
                  <dd className="mt-1 font-heading font-bold num">
                    {r.perUnit
                      ? `${formatCOP(r.perUnit[0])} – ${formatCOP(r.perUnit[1])}`
                      : r.containers
                        ? [r.containers.n40 ? `${r.containers.n40} × 40'` : '', r.containers.n20 ? `${r.containers.n20} × 20'` : ''].filter(Boolean).join(' + ')
                        : 'Agrega unidades para verlo'}
                  </dd>
                </div>
              </dl>
            </div>
          )}
        </div>

        <div className="rounded-[6px] border border-cbp-gold/40 bg-cbp-gold-soft/60 p-5 text-[0.84rem] leading-relaxed text-cbp-ink">
          <p className="font-heading font-bold flex items-center gap-2">
            <Icon name="sparkle" className="w-4 h-4 text-[#9A7410]" />
            Es un rango, no una cotización
          </p>
          <p className="mt-1.5 text-cbp-muted">
            El arancel real depende de la subpartida exacta de tu producto, y los fletes cambian según temporada y naviera. Tampoco incluye vistos
            buenos, registros previos ni franja de precios. Todo eso lo resolvemos en la Asesoría Básica de Importación.
          </p>
        </div>

        <div className="surface p-6 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="eyebrow text-cbp-green-dark">Cálculo exacto · Servicio {s04.id}</p>
              <p className="mt-2 font-heading font-extrabold text-xl tracking-tight">{s04.name}</p>
              <p className="mt-1 text-[0.88rem] text-cbp-muted">Clasificación arancelaria y matriz de costos completa con tu producto real.</p>
            </div>
            <span className="font-heading font-bold text-[1rem] text-cbp-green-dark whitespace-nowrap num">{priceLabel(s04.priceFrom)}</span>
          </div>
          <div className="mt-5">
            <ServiceActions
              serviceId={s04.id}
              note={summary}
              scheduleLabel="Agendar asesoría"
              waMessage={`Hola, CrossBorder Partners. Usé el estimador de importación de su web: ${summary}. Quiero el cálculo exacto con la Asesoría Básica de Importación.`}
            />
          </div>
          <p className="mt-4 text-[0.82rem] text-cbp-subtle">
            ¿Prefieres que nos encarguemos de todo?{' '}
            <a href="/importar#servicio-05" className="font-semibold text-cbp-green-dark underline decoration-cbp-green/40 underline-offset-4 hover:decoration-cbp-green">
              Mira la Importación Integral
            </a>
            .
          </p>
        </div>

        {r && (
          <div className="surface p-5 sm:px-7">
            <EmailResult leadType="estimador-importacion" summary={summary} details={{ categoria: category, origen: origin, transporte: mode, kg, m3, trm: trmNum }} />
          </div>
        )}
      </div>
    </div>
  );
}
