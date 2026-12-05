import { useEffect, useRef, useState } from 'react';

/**
 * Video de fondo del hero, en bucle y sin controles.
 * Carga la versión de 480p en móvil y la de 720p en escritorio. Con "reducir movimiento"
 * activado no se reproduce y queda el póster.
 */
interface Props {
  poster: string;
  src: { desktop: string; mobile: string };
}

export default function HeroVideo({ poster, src }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.src = window.innerWidth < 768 ? src.mobile : src.desktop;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    v.play().catch(() => {});
  }, [src.desktop, src.mobile]);

  return (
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
      onPlaying={() => setReady(true)}
      onLoadedData={() => setReady(true)}
    />
  );
}
