import { useState, type FormEvent } from 'react';
import Icon from './Icon';
import { submitLead } from '../../lib/leads';

export const REPORT_URL = '/descargas/muestra-diagnostico-exportador.pdf';

/** Formulario: el PDF de muestra se entrega a cambio del correo. */
export default function ReportDownload({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const email = String(new FormData(form).get('email') ?? '').trim();
    const empresa = String(new FormData(form).get('empresa') ?? '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError('Escribe un correo válido para enviarte la muestra.');
      return;
    }
    setError('');
    setStatus('sending');
    await submitLead('descarga-muestra-diagnostico', { email, empresa });
    setStatus('done');
    // Descarga inmediata
    const a = document.createElement('a');
    a.href = REPORT_URL;
    a.download = 'Muestra-Diagnostico-Exportador-CrossBorder.pdf';
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  if (status === 'done') {
    return (
      <div className={`pop-in rounded-[6px] p-5 ${tone === 'dark' ? 'bg-white/[0.06] border border-white/15' : 'bg-cbp-green-soft border border-cbp-green/30'}`}>
        <p className="flex items-center gap-2 font-heading font-bold">
          <Icon name="check" className="w-5 h-5 shrink-0 text-cbp-green" strokeWidth={2.4} />
          Tu descarga empezó.
        </p>
        <p className={`mt-2 text-[0.88rem] ${tone === 'dark' ? 'text-white/70' : 'text-cbp-muted'}`}>
          Si no se abrió,{' '}
          <a href={REPORT_URL} download className="font-semibold underline underline-offset-4 decoration-cbp-green hover:text-cbp-green-dark">
            descarga el PDF aquí
          </a>
          .
        </p>
      </div>
    );
  }

  const fieldClass = 'field';
  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      <div className="grid sm:grid-cols-[1fr_1fr] gap-3">
        <div>
          <label htmlFor="rd-email" className={`field-label ${tone === 'dark' ? '!text-white' : ''}`}>
            Correo de trabajo
          </label>
          <input id="rd-email" name="email" type="email" autoComplete="email" required placeholder="nombre@empresa.com" className={fieldClass} aria-invalid={!!error} aria-describedby="rd-error" />
        </div>
        <div>
          <label htmlFor="rd-empresa" className={`field-label ${tone === 'dark' ? '!text-white' : ''}`}>
            Empresa <span className="font-normal opacity-60">(opcional)</span>
          </label>
          <input id="rd-empresa" name="empresa" type="text" autoComplete="organization" placeholder="Tu empresa" className={fieldClass} />
        </div>
      </div>
      <p id="rd-error" className="text-[0.8rem] text-cbp-red min-h-[1rem]" role="alert">
        {error}
      </p>
      <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={status === 'sending'}>
        <Icon name="download" className="w-[18px] h-[18px]" strokeWidth={2} />
        {status === 'sending' ? 'Preparando…' : 'Descargar la muestra en PDF'}
      </button>
      <p className={`text-[0.75rem] ${tone === 'dark' ? 'text-white/55' : 'text-cbp-subtle'}`}>
        PDF de 5 páginas. Usamos tu correo solo para enviarte información de CrossBorder Partners.
      </p>
    </form>
  );
}
