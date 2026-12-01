import { useState, type FormEvent } from 'react';
import Icon from './Icon';
import { submitLead, type LeadType } from '../../lib/leads';

interface Props {
  leadType: LeadType;
  /** Resumen del resultado que se envía junto con el correo. */
  summary: string;
  details?: Record<string, unknown>;
}

/** "Recibe este resultado en tu correo": captura opcional al final de cada herramienta. */
export default function EmailResult({ leadType, summary, details = {} }: Props) {
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get('email') ?? '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError('Escribe un correo válido.');
      return;
    }
    setError('');
    setState('sending');
    await submitLead(leadType, { email, resumen: summary, ...details });
    setState('done');
  };

  if (state === 'done') {
    return (
      <p className="pop-in flex items-center gap-2 text-[0.92rem] font-heading font-bold">
        <Icon name="check" className="w-5 h-5 shrink-0 text-cbp-green" strokeWidth={2.4} />
        Listo. Te enviamos el resultado y un asesor puede contactarte.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex-1 min-w-[min(100%,22rem)]">
      <label htmlFor={`er-${leadType}`} className="block text-[0.86rem] font-heading font-bold text-cbp-ink mb-2">
        ¿Quieres este resultado en tu correo?
      </label>
      <div className="flex flex-col sm:flex-row gap-2">
        <input id={`er-${leadType}`} name="email" type="email" autoComplete="email" placeholder="nombre@empresa.com" className="field sm:max-w-xs" aria-invalid={!!error} />
        <button type="submit" className="btn btn-dark btn-sm" disabled={state === 'sending'}>
          {state === 'sending' ? 'Enviando…' : 'Enviarme el resultado'}
        </button>
      </div>
      {error && (
        <p className="mt-1.5 text-[0.8rem] text-cbp-red" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
