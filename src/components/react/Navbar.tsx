import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { PAGES, TOOLS } from '../../data/site';

type Item = { href: string; title: string; short: string };
type Menu = { id: string; label: string; items: Item[]; footer: { href: string; label: string }; match: string[] };

const MENUS: Menu[] = [
  {
    id: 'servicios',
    label: 'Servicios',
    items: [PAGES.exportar, PAGES.importar, PAGES.zlc, PAGES.hub],
    footer: { href: PAGES.servicios.href, label: 'Ver los 7 servicios con precios' },
    match: ['/servicios', '/exportar', '/importar', '/zona-libre-colon', '/hub'],
  },
  {
    id: 'herramientas',
    label: 'Herramientas',
    items: [TOOLS.finder, TOOLS.export, TOOLS.import, TOOLS.zlc, TOOLS.apply],
    footer: { href: '/#herramientas', label: 'Gratuitas y sin registro: ver todas' },
    match: ['/herramientas'],
  },
];

const LINKS = [PAGES.nosotros, PAGES.contacto];

interface Props {
  logo: { src: string; width: number; height: number };
  path: string;
}

export default function Navbar({ logo, path }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);
  const clean = path.replace(/\/$/, '') || '/';
  const isActive = (prefixes: string[]) => prefixes.some((p) => clean === p || clean.startsWith(p + '/'));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Cerrar desplegables con Escape o clic afuera.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  // Bloquear el scroll del body con el menú móvil abierto.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const show = (id: string) => {
    window.clearTimeout(hoverTimer.current);
    setOpen(id);
  };
  const hideSoon = () => {
    hoverTimer.current = window.setTimeout(() => setOpen(null), 160);
  };

  const linkClass = (on: boolean) =>
    `relative inline-flex items-center gap-1 h-[76px] px-3 text-[0.88rem] font-medium transition-colors duration-200 hover:text-cbp-green-dark active:text-black cursor-pointer ${
      on ? 'text-cbp-ink' : 'text-cbp-muted'
    } after:absolute after:inset-x-3 after:bottom-[22px] after:h-[2px] after:bg-cbp-green after:origin-left after:transition-transform after:duration-300 ${
      on ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white border-b border-cbp-line transition-shadow duration-300 ${
        scrolled || menuOpen ? 'shadow-[0_8px_24px_-20px_rgb(13_38_20/0.35)]' : ''
      }`}
    >
      <nav className="wrap h-[76px] flex items-center justify-between gap-6" aria-label="Principal">
        <a href="/" className="shrink-0 rounded-sm transition-opacity duration-200 hover:opacity-75 active:opacity-60" aria-label="CrossBorder Partners, inicio">
          <img src={logo.src} width={logo.width} height={logo.height} alt="CrossBorder Partners" className="h-8 sm:h-9 w-auto" />
        </a>

        {/* Escritorio */}
        <div ref={navRef} className="hidden lg:flex items-center">
          {MENUS.map((m) => {
            const isOpen = open === m.id;
            const wide = m.items.length > 4;
            // Con un número impar de ítems, el último ocupa las dos columnas.
            const odd = m.items.length % 2 === 1;
            const lastRow = odd ? m.items.length - 1 : m.items.length - 2;
            return (
              <div key={m.id} className="relative" onMouseEnter={() => show(m.id)} onMouseLeave={hideSoon}>
                <button
                  type="button"
                  className={linkClass(isActive(m.match) || isOpen)}
                  aria-expanded={isOpen}
                  aria-controls={`menu-${m.id}`}
                  onClick={() => setOpen(isOpen ? null : m.id)}
                >
                  {m.label}
                  <Icon name="chevronDown" className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} strokeWidth={2} />
                </button>

                <div
                  id={`menu-${m.id}`}
                  className={`absolute left-0 top-full transition-[opacity,transform] duration-200 ${wide ? 'w-[36rem]' : 'w-[32rem]'} ${
                    isOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-1 pointer-events-none'
                  }`}
                  style={{ transitionTimingFunction: 'var(--ease-spring)' }}
                >
                  <div className="surface-float border border-cbp-line overflow-hidden">
                    <ul className="grid grid-cols-2">
                      {m.items.map((t, i) => (
                        <li
                          key={t.href}
                          className={`border-cbp-line ${odd && i === m.items.length - 1 ? 'col-span-2' : i % 2 === 0 ? 'border-r' : ''} ${i < lastRow ? 'border-b' : ''}`}
                        >
                          <a
                            href={t.href}
                            tabIndex={isOpen ? 0 : -1}
                            className="group relative block h-full px-5 py-4 transition-colors duration-200 hover:bg-cbp-paper focus-visible:bg-cbp-paper active:bg-cbp-sand"
                            onClick={() => setOpen(null)}
                          >
                            <span className="absolute left-0 top-0 bottom-0 w-[3px] origin-top scale-y-0 bg-cbp-green transition-transform duration-300 group-hover:scale-y-100" aria-hidden="true" />
                            <span className="flex items-center justify-between gap-2 text-[0.92rem] font-semibold text-cbp-ink leading-snug transition-colors duration-200 group-hover:text-cbp-green-dark">
                              {t.title}
                              <Icon name="arrowRight" className="w-4 h-4 shrink-0 opacity-0 -translate-x-1 transition-[opacity,transform] duration-300 group-hover:opacity-100 group-hover:translate-x-0" strokeWidth={2} />
                            </span>
                            <span className="block text-[0.78rem] leading-snug text-cbp-subtle mt-1">{t.short}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={m.footer.href}
                      tabIndex={isOpen ? 0 : -1}
                      onClick={() => setOpen(null)}
                      className="group flex items-center justify-between border-t border-cbp-line bg-cbp-paper px-5 py-3 text-[0.82rem] font-semibold text-cbp-ink transition-colors duration-200 hover:bg-cbp-ink hover:text-white active:bg-black"
                    >
                      {m.footer.label}
                      <Icon name="arrowRight" className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}

          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className={linkClass(isActive([l.href]))} aria-current={isActive([l.href]) ? 'page' : undefined}>
              {l.title}
            </a>
          ))}
        </div>

        <a href={PAGES.contacto.href} className="hidden lg:inline-flex btn btn-primary btn-sm">
          Hablemos
        </a>

        {/* Botón menú móvil */}
        <button
          type="button"
          className="lg:hidden -mr-2 grid h-11 w-11 place-items-center rounded-md text-cbp-ink transition-colors hover:bg-cbp-paper active:bg-cbp-sand cursor-pointer"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          aria-controls="menu-movil"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} className="w-6 h-6" strokeWidth={2} />
        </button>
      </nav>

      {/* Menú móvil */}
      <div
        id="menu-movil"
        className={`lg:hidden overflow-y-auto bg-white transition-[opacity,transform] duration-300 ${
          menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}
        style={{ height: menuOpen ? 'calc(100dvh - 76px)' : 0, transitionTimingFunction: 'var(--ease-spring)' }}
      >
        <div className="wrap py-4 flex flex-col">
          {MENUS.map((m) => (
            <div key={m.id} className="mb-6">
              <p className="mb-1 text-[0.8rem] font-semibold text-cbp-subtle">{m.label}</p>
              {[...m.items, { href: m.footer.href, title: m.id === 'servicios' ? 'Todos los servicios' : '', short: '' }]
                .filter((t) => t.title)
                .map((t) => (
                  <a
                    key={t.href + t.title}
                    href={t.href}
                    className="flex items-center justify-between gap-3 py-3 border-b border-cbp-line font-heading font-bold text-[1.1rem] tracking-tight text-cbp-ink active:bg-cbp-paper active:text-cbp-green-dark"
                    onClick={() => setMenuOpen(false)}
                  >
                    {t.title}
                    <Icon name="arrowRight" className="w-4 h-4 text-cbp-subtle" strokeWidth={2} />
                  </a>
                ))}
            </div>
          ))}
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="py-3.5 font-heading font-bold text-[1.35rem] tracking-tight text-cbp-ink border-b border-cbp-line active:text-cbp-green-dark"
              onClick={() => setMenuOpen(false)}
            >
              {l.title}
            </a>
          ))}
          <a href={PAGES.contacto.href} className="btn btn-primary mt-7" onClick={() => setMenuOpen(false)}>
            Hablemos
          </a>
        </div>
      </div>
    </header>
  );
}
