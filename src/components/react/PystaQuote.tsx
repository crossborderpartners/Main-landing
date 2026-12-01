import { useState, type FormEvent } from 'react';
import Icon from './Icon';
import { CATALOG_IS_SAMPLE, PYSTA_PRODUCTS, VOLUME_TIERS } from '../../data/pysta';
import { formatNumber, formatUSD } from '../../lib/format';
import { formToObject, submitLead } from '../../lib/leads';
import { whatsappLink } from '../../lib/contact';

/** Cotizador PYSTA: el comprador arma su pedido por cajas y pide la cotización. */
export default function PystaQuote() {
  const [qty, setQty] = useState<Record<string, number>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');

  const lines = PYSTA_PRODUCTS.filter((p) => (qty[p.sku] ?? 0) > 0).map((p) => ({ ...p, cases: qty[p.sku] }));
  const totalCases = lines.reduce((a, l) => a + l.cases, 0);
  const allPriced = lines.length > 0 && lines.every((l) => l.priceUSD !== null);
  const tier = [...VOLUME_TIERS].reverse().find((t) => totalCases >= t.minCases)!;
  const subtotal = allPriced ? lines.reduce((a, l) => a + l.cases * (l.priceUSD ?? 0), 0) : null;
  const total = subtotal !== null ? subtotal * (1 - tier.discount) : null;
  const belowMin = lines.filter((l) => l.cases < l.minCases);

  const orderText = lines.map((l) => `• ${l.name} (${l.sku}): ${l.cases} cajas`).join('\n');

  const setCases = (sku: string, v: number) => setQty((q) => ({ ...q, [sku]: Math.max(0, Math.min(9999, Math.round(v) || 0)) }));

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) return form.reportValidity();
    setStatus('sending');
    await submitLead('cotizacion-pysta', { ...formToObject(form), pedido: orderText, total_cajas: totalCases });
    setStatus('done');
  };

  return (
    <div className="grid lg:grid-cols-[1.25fr_1fr] gap-6 items-start">
      <div className="surface-raised overflow-hidden">
        {CATALOG_IS_SAMPLE && (
          <p className="flex items-start gap-2.5 border-b border-cbp-gold/30 bg-cbp-gold-soft/70 px-6 py-3 text-[0.84rem] text-cbp-ink">
            <Icon name="sparkle" className="mt-0.5 w-4 h-4 shrink-0 text-[#9A7410]" />
            Catálogo en preparación: las referencias son de muestra. Arma tu pedido y te enviamos la cotización con las referencias vigentes.
          </p>
        )}
        <ul className="divide-y divide-cbp-line">
          {PYSTA_PRODUCTS.map((p) => {
            const n = qty[p.sku] ?? 0;
            return (
              <li key={p.sku} className={`flex flex-wrap items-center gap-4 px-6 py-5 transition-colors duration-300 ${n > 0 ? 'bg-cbp-green-soft/60' : ''}`}>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[4px] bg-cbp-paper text-cbp-green-dark">
                  <Icon name="box" className="w-6 h-6" />
                </span>
                <div className="flex-1 min-w-[10rem]">
                  <p className="font-heading font-bold text-cbp-ink">{p.name}</p>
                  <p className="text-[0.8rem] text-cbp-subtle">
                    {p.sku} · {p.presentation} · {p.unitsPerCase} u/caja · mín. {p.minCases} cajas
                  </p>
                  <p className="mt-0.5 text-[0.82rem] font-semibold text-cbp-ink">{p.priceUSD !== null ? `${formatUSD(p.priceUSD)} por caja` : 'Precio en cotización'}</p>
                </div>
                <div className="flex items-center rounded-[6px] border border-cbp-line bg-white">
                  <button
                    type="button"
                    aria-label={`Quitar una caja de ${p.name}`}
                    onClick={() => setCases(p.sku, n - 1)}
                    disabled={n === 0}
                    className="grid h-10 w-10 place-items-center rounded-l-lg text-cbp-ink transition-colors hover:bg-cbp-paper active:bg-cbp-sand disabled:opacity-30"
                  >
                    <Icon name="minus" className="w-4 h-4" strokeWidth={2.2} />
                  </button>
                  <input
                    aria-label={`Cajas de ${p.name}`}
                    inputMode="numeric"
                    value={n}
                    onChange={(e) => setCases(p.sku, Number(e.target.value))}
                    className="h-10 w-14 border-x border-cbp-line text-center font-heading font-bold num focus:outline-none focus:bg-cbp-green-soft"
                  />
                  <button
                    type="button"
                    aria-label={`Agregar una caja de ${p.name}`}
                    onClick={() => setCases(p.sku, n === 0 ? p.minCases : n + 1)}
                    className="grid h-10 w-10 place-items-center rounded-r-lg text-cbp-ink transition-colors hover:bg-cbp-paper active:bg-cbp-sand"
                  >
                    <Icon name="plus" className="w-4 h-4" strokeWidth={2.2} />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="flex flex-wrap gap-2 border-t border-cbp-line bg-cbp-paper px-6 py-4 text-[0.78rem] text-cbp-muted">
          <span className="font-heading font-bold text-cbp-ink">Descuento por volumen:</span>
          {VOLUME_TIERS.slice(1).map((t) => (
            <span key={t.label} className={tier.label === t.label ? 'font-semibold text-cbp-green-dark underline underline-offset-4' : ''}>
              {t.label}: −{Math.round(t.discount * 100)} %
            </span>
          ))}
        </div>
      </div>

      {/* Resumen + solicitud */}
      <div className="lg:sticky lg:top-24 surface-float border border-cbp-line overflow-hidden">
        <div className="bg-cbp-night text-white px-6 py-6">
          <p className="eyebrow text-cbp-bright">Tu pedido</p>
          <p className="mt-2 font-heading font-extrabold text-4xl tracking-tight num">
            {formatNumber(totalCases)} <span className="text-xl font-semibold text-white/60">cajas</span>
          </p>
          <p className="mt-1 text-[0.86rem] text-white/65">
            {lines.length === 0
              ? 'Agrega cajas con los botones +.'
              : total !== null
                ? `Total estimado: ${formatUSD(total)}${tier.discount ? ` (incluye −${Math.round(tier.discount * 100)} %)` : ''}`
                : `${lines.length} referencia${lines.length > 1 ? 's' : ''} · precio en cotización`}
          </p>
        </div>

        {status === 'done' ? (
          <div className="pop-in p-6">
            <p className="flex items-center gap-2 font-heading font-bold">
              <Icon name="check" className="w-5 h-5 shrink-0 text-cbp-green" strokeWidth={2.4} />
              Solicitud enviada
            </p>
            <p className="mt-2 text-[0.9rem] text-cbp-muted">Te enviamos la cotización con precios, disponibilidad y condiciones de entrega.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="p-6 space-y-3">
            {belowMin.length > 0 && (
              <p className="rounded-[6px] bg-cbp-gold-soft px-3 py-2 text-[0.8rem] text-cbp-ink">
                {belowMin.map((l) => l.name).join(', ')}: el pedido mínimo es de {belowMin[0].minCases} cajas.
              </p>
            )}
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <label htmlFor="pq-empresa" className="field-label">
                  Empresa
                </label>
                <input id="pq-empresa" name="empresa" required autoComplete="organization" className="field" />
              </div>
              <div>
                <label htmlFor="pq-email" className="field-label">
                  Correo
                </label>
                <input id="pq-email" name="email" type="email" required autoComplete="email" className="field" />
              </div>
              <div>
                <label htmlFor="pq-tel" className="field-label">
                  WhatsApp
                </label>
                <input id="pq-tel" name="whatsapp" type="tel" required autoComplete="tel" className="field" placeholder="+507" />
              </div>
              <div className="col-span-2">
                <label htmlFor="pq-entrega" className="field-label">
                  Ciudad o zona de entrega
                </label>
                <input id="pq-entrega" name="entrega" className="field" placeholder="Ej. Ciudad de Panamá" />
              </div>
            </div>
            <button type="submit" disabled={lines.length === 0 || status === 'sending'} className="btn btn-primary w-full">
              {status === 'sending' ? 'Enviando…' : 'Solicitar cotización'}
            </button>
            <a
              href={whatsappLink(`Hola, CrossBorder Partners. Quiero cotizar productos PYSTA para entrega en Panamá:\n${orderText || '(aún sin referencias)'}`)}
              target="_blank"
              rel="noopener"
              aria-disabled={lines.length === 0}
              className={`btn btn-ghost w-full ${lines.length === 0 ? 'pointer-events-none opacity-50' : ''}`}
            >
              <Icon name="whatsapp" className="w-[18px] h-[18px] text-cbp-green-dark" />
              Enviar pedido por WhatsApp
            </a>
          </form>
        )}
      </div>
    </div>
  );
}
