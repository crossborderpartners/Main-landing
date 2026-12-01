import { useEffect, useRef, useState } from 'react';
import type { Figure } from '../../data/zlc';

const fmt = (v: number, f: Figure) => {
  const n = f.plain
    ? String(Math.round(v))
    : new Intl.NumberFormat('es-CO', { minimumFractionDigits: f.decimals ?? 0, maximumFractionDigits: f.decimals ?? 0 }).format(v);
  return `${f.prefix ?? ''}${n}${f.suffix ?? ''}`;
};

/** Cifras que cuentan hacia arriba al entrar en pantalla (respeta "reducir movimiento"). */
export default function CountUp({ figures, tone = 'dark' }: { figures: Figure[]; tone?: 'dark' | 'light' }) {
  const ref = useRef<HTMLDListElement>(null);
  // El HTML del servidor trae las cifras finales (SEO / sin JS). Si al hidratar
  // el bloque está fuera de pantalla, se reinicia en 0 y cuenta al aparecer.
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return; // ya visible: no animar
    setProgress(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const duration = 1800;
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          setProgress(1 - Math.pow(2, -10 * t)); // ease-out expo
          if (t < 1) raf = requestAnimationFrame(tick);
          else setProgress(1);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const dark = tone === 'dark';
  return (
    <dl ref={ref} className={`grid grid-cols-2 lg:grid-cols-4 border-t ${dark ? 'border-white/15' : 'border-cbp-line'}`}>
      {figures.map((f, i) => {
        // Los años arrancan cerca de su valor para no "contar desde cero".
        const from = f.plain ? f.value - 60 : 0;
        const v = from + (f.value - from) * progress;
        return (
          <div
            key={f.label}
            className={`py-7 ${i % 2 === 1 ? 'pl-5 border-l' : 'pr-5'} ${i >= 2 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:pl-5 lg:border-l' : ''} ${
              dark ? 'border-white/15' : 'border-cbp-line'
            }`}
          >
            <dt className="sr-only">{f.label}</dt>
            <dd>
              <span
                className={`block whitespace-nowrap font-heading font-extrabold text-[1.65rem] sm:text-[2.4rem] xl:text-[2.7rem] leading-none tracking-tight num ${dark ? 'text-white' : 'text-cbp-ink'}`}
                aria-label={fmt(f.value, f)}
              >
                {fmt(v, f)}
              </span>
              <span className={`block mt-2 text-[0.86rem] leading-snug ${dark ? 'text-white/60' : 'text-cbp-muted'}`}>{f.label}</span>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
