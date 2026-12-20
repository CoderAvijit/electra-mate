import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { trackRepair } from '../api';
import business from '../business';
import { STATUSES, STEPS, formatDate } from '../repairStatus';
import usePageMeta from '../usePageMeta';

const ERRORS = {
  404: 'We couldn’t find a repair with that number and phone. Check both and try again.',
  429: 'Too many tries. Wait ten minutes, then try again.',
};

function Progress({ repair }) {
  const ref = useRef(null);

  // On phones the result starts below the visible part of the page.
  useEffect(() => {
    ref.current.scrollIntoView({ block: 'start' });
  }, [repair]);

  const { history, status } = repair;
  const next = status === 'CANCELLED' ? [] : STEPS.slice(STEPS.indexOf(status) + 1);

  return (
    <section ref={ref} className="repair" aria-labelledby="repair-title" role="status">
      <p className="repair-number">{repair.trackingNumber}</p>
      <h2 id="repair-title">{STATUSES[status].label}</h2>
      <p>{repair.serviceType}: {repair.message}</p>
      <ol className="timeline">
        {history.map((step, i) => (
          <li key={step.changedAt} className={i === history.length - 1 ? 'done current' : 'done'}>
            <strong>{STATUSES[step.status].label}</strong>
            <span className="when">{formatDate(step.changedAt)}</span>
            {step.note && <p>{step.note}</p>}
          </li>
        ))}
        {next.map((key) => (
          <li key={key}>{STATUSES[key].label}<span className="sr-only"> (not yet)</span></li>
        ))}
      </ol>
      <p>Questions? Call <a href={business.phoneLink}>{business.phoneDisplay}</a>.</p>
    </section>
  );
}

export default function Track() {
  usePageMeta('Track your repair', `Check the progress of your repair at ${business.name}, ${business.town}.`);
  const [params] = useSearchParams();
  const [number, setNumber] = useState(params.get('number') || '');
  const [phone, setPhone] = useState('');
  const [repair, setRepair] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    setRepair(null);
    try {
      setRepair(await trackRepair(number, phone));
    } catch (e) {
      setError(ERRORS[e.status] || `We can’t check right now. Try again, or call ${business.phoneDisplay}.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="wrap section form-page">
      <h1>Track your repair</h1>
      <p className="lead">Use the request number we gave you and the phone number you entered with it.</p>
      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="number">Request number</label>
          <input id="number" value={number} onChange={(e) => setNumber(e.target.value)} placeholder="RANA-" maxLength="40" autoCapitalize="characters" autoComplete="off" spellCheck="false" required />
        </div>
        <div className="field">
          <label htmlFor="track-phone">Mobile number</label>
          <input id="track-phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength="20" required />
        </div>
        {error && <p className="error error-box" role="alert">{error}</p>}
        <button type="submit" className="button" disabled={loading}>{loading ? 'Checking…' : 'Check progress'}</button>
      </form>
      {repair && <Progress repair={repair} />}
    </section>
  );
}
