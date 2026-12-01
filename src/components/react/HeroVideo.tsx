import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

/**
 * Video de fondo del hero: el recorrido de una mercancía en 7 etapas.
 * Debajo del titular muestra la etapa que se está viendo; cada etapa es clicable.
 * El montaje está en /public/video (7 clips de 4,5 s con fundidos de 0,7 s → cada etapa empieza cada 3,8 s).
 */
const STEP = 3.8;
const FADE_MID = 0.35;
export const HERO_CHAPTERS = ['Origen', 'Bodega', 'Transporte', 'Puerto', 'Tránsito', 'Destino', 'Entrega'];

interface Props {
  poster: string;
  src: { desktop: string; mobile: string };
}

export default function HeroVideo({ poster, src }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [time, setTime] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);

  // Fuente según el ancho y respeto a "reducir movimiento".
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.src = window.innerWidth < 768 ? src.mobile : src.desktop;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setPaused(true);
      return;
    }
    v.play().catch(() => setPaused(true));
  }, [src.desktop, src.mobile]);

  const n = HERO_CHAPTERS.length;
  const idx = Math.min(n - 1, Math.max(0, Math.floor((time - FADE_MID) / STEP)));
  const chapterStart = (i: number) => (i === 0 ? 0 : i * STEP + FADE_MID);
  const chapterEnd = (i: number) => (i === n - 1 ? (ref.current?.duration || n * STEP + 0.7) : (i + 1) * STEP + FADE_MID);
  const progress = (i: number) => {
    if (i < idx) return 1;
    if (i > idx) return 0;
    const s = chapterStart(i);
    return Math.min(1, Math.max(0, (time - s) / (chapterEnd(i) - s)));
  };

  const jump = (i: number) => {
    const v = ref.current;
    if (!v) return;
    v.currentTime = chapterStart(i) + 0.01;
    setTime(v.currentTime);
    if (v.paused) v.play().then(() => setPaused(false)).catch(() => {});
  };

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().then(() => setPaused(false)).catch(() => {});
    else {
      v.pause();
      setPaused(true);
    }
  };

  return (
    <>
      <video
        ref={ref}
        className={`absolute inset-0 -z-10 h-full w-full object-cover transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}
        poster={poster}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onPlaying={() => {
          setReady(true);
          setPaused(false);
        }}
        onLoadedData={() => setReady(true)}
      />

      {/* Etapas del recorrido */}
      <div className="wrap relative pb-5 sm:pb-6">
        <div className="flex items-center gap-4 border-t border-white/20 pt-4">
          <button
            type="button"
            onClick={toggle}
            aria-label={paused ? 'Reproducir el video' : 'Pausar el video'}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-[4px] border border-white/40 text-white transition-colors duration-200 hover:bg-white hover:text-cbp-ink active:bg-white/80 cursor-pointer"
          >
            <Icon name={paused ? 'play' : 'pause'} className="w-4 h-4" strokeWidth={2} />
          </button>
          <p className="sm:hidden text-[0.82rem] text-white/80">
            <span className="text-white/55 num">{String(idx + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span> · {HERO_CHAPTERS[idx]}
          </p>
          <ol className="hidden sm:grid flex-1 gap-3" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }} aria-label="Etapas del recorrido">
            {HERO_CHAPTERS.map((c, i) => (
              <li key={c}>
                <button
                  type="button"
                  onClick={() => jump(i)}
                  aria-current={i === idx ? 'step' : undefined}
                  aria-label={`Ver la etapa ${i + 1}: ${c}`}
                  className="group block w-full text-left cursor-pointer"
                >
                  <span className="block h-[2px] w-full overflow-hidden bg-white/25">
                    <span
                      className="block h-full origin-left bg-cbp-bright transition-transform duration-300 ease-linear"
                      style={{ transform: `scaleX(${progress(i)})` }}
                    />
                  </span>
                  <span
                    className={`mt-2 block text-[0.78rem] transition-colors duration-200 ${
                      i === idx ? 'text-white' : 'text-white/55 group-hover:text-white'
                    }`}
                  >
                    <span className="num text-white/45 group-hover:text-cbp-bright">{String(i + 1).padStart(2, '0')}</span> {c}
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <div className="sm:hidden flex flex-1 gap-1" aria-hidden="true">
            {HERO_CHAPTERS.map((c, i) => (
              <span key={c} className="h-[2px] flex-1 overflow-hidden bg-white/25">
                <span className="block h-full origin-left bg-cbp-bright" style={{ transform: `scaleX(${progress(i)})` }} />
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
