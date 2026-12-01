import { useState, type FormEvent } from 'react';
import Icon from './Icon';
import { submitLead } from '../../lib/leads';

export default function HubSignupForm() {
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get('email') ?? '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError('Escribe un correo válido.');
      return;
    }
    setError('');
    await submitLead('hub-acceso-anticipado', { email });
    setDone(true);
  };

  if (done) {
    return (
      <p className="pop-in flex items-center gap-2 font-heading font-bold text-cbp-ink">
        <Icon name="check" className="w-5 h-5 shrink-0 text-cbp-green" strokeWidth={2.4} />
        Listo, te avisamos cuando abra.
      </p>
    );
  }

  return (
    <form className="w-full md:w-[25rem]" onSubmit={handleSubmit} noValidate>
      <div className="flex flex-col sm:flex-row gap-2.5">
        <label htmlFor="hub-email" className="sr-only">
          Correo
        </label>
        <input id="hub-email" type="email" name="email" autoComplete="email" placeholder="tu@empresa.com" className="field flex-1" aria-invalid={!!error} />
        <button type="submit" className="btn btn-dark">
          Avísame
        </button>
      </div>
      {error && (
        <p className="mt-2 text-[0.8rem] text-cbp-red" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
