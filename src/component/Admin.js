import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { listRepairs, updateRepair } from '../api';
import business from '../business';
import { STATUSES, formatDate } from '../repairStatus';
import usePageMeta from '../usePageMeta';

// Kept only until the browser tab is closed.
const STORAGE_KEY = 'shop-login';

const basicAuth = (username, password) =>
  `Basic ${btoa(String.fromCharCode(...new TextEncoder().encode(`${username}:${password}`)))}`;

function Login({ onLogin, notice }) {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(notice);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    const auth = basicAuth(username, password);
    try {
      await listRepairs(auth, { status: '', search: '', page: 0 });
      onLogin(auth);
    } catch (e) {
      setBusy(false);
      setError(
        e.status === 401 ? 'That username or password is wrong.'
          : e.status === 429 ? 'Too many wrong tries. Wait ten minutes, then try again.'
            : 'The server isn’t responding. Try again in a minute.'
      );
    }
  };

  return (
    <section className="wrap section form-page">
      <h1>Shop login</h1>
      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="username">Username</label>
          <input id="username" autoComplete="username" value={username} onChange={(e) => setUsername(e.target.value)} required />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        {error && <p className="error error-box" role="alert">{error}</p>}
        <button type="submit" className="button" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
    </section>
  );
}

function RepairCard({ repair, auth, onSaved, onError }) {
  const [status, setStatus] = useState(repair.status);
  const [note, setNote] = useState('');
  const [state, setState] = useState('idle'); // idle | saving | saved | failed
  const becomesReady = status === 'READY' && repair.status !== 'READY';
  const changed = status !== repair.status || note.trim() !== '';

  const handleSubmit = async (event) => {
    event.preventDefault();
    setState('saving');
    try {
      const saved = await updateRepair(auth, repair.id, status, note);
      setNote('');
      setState('saved');
      onSaved(saved);
    } catch (e) {
      setState('failed');
      onError(e);
    }
  };

  return (
    <li className="job">
      <div>
        <p className="job-top">
          <span className={`badge badge-${repair.status.toLowerCase()}`}>{STATUSES[repair.status].short}</span>
          <span className="repair-number">{repair.trackingNumber}</span>
          <span className="when">{formatDate(repair.createdAt)}</span>
        </p>
        <h2>{repair.serviceType}</h2>
        <p className="job-message">{repair.message}</p>
        <p>{repair.name}, {repair.location}</p>
        <p className="job-contact">
          <a href={`tel:${repair.phone}`}>{repair.phone}</a>
          <a href={`https://wa.me/${repair.phone.replace('+', '')}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href={`mailto:${repair.email}`}>{repair.email}</a>
        </p>
        {repair.history.length > 1 && (
          <details>
            <summary>History</summary>
            <ul>
              {repair.history.map((step) => (
                <li key={step.changedAt}>
                  {formatDate(step.changedAt)}: {STATUSES[step.status].short}{step.note && `. ${step.note}`}
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor={`status-${repair.id}`}>Status</label>
          <select id={`status-${repair.id}`} value={status} onChange={(e) => { setStatus(e.target.value); setState('idle'); }}>
            {Object.entries(STATUSES).map(([key, { short }]) => <option key={key} value={key}>{short}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor={`note-${repair.id}`}>Note the customer will see (optional)</label>
          <textarea id={`note-${repair.id}`} rows="2" maxLength="500" value={note} onChange={(e) => { setNote(e.target.value); setState('idle'); }} />
        </div>
        {becomesReady && <p>Saving this also emails the customer that the repair is ready.</p>}
        <button type="submit" className="button button-small" disabled={!changed || state === 'saving'}>
          {state === 'saving' ? 'Saving…' : 'Save update'}
        </button>
        <p className={state === 'failed' ? 'error' : 'saved'} role="status">
          {state === 'saved' && 'Saved. The customer can see it now.'}
          {state === 'failed' && 'Not saved. Try again.'}
        </p>
      </form>
    </li>
  );
}

function Dashboard({ auth, onLogout }) {
  const [status, setStatus] = useState('');
  const [search, setSearch] = useState('');
  const [data, setData] = useState({ items: [], counts: {}, hasMore: false });
  const [state, setState] = useState('loading'); // loading | ready | failed
  const page = useRef(0);
  const latest = useRef(0);

  const handleError = useCallback((e) => {
    if (e.status === 401) onLogout('Please sign in again.');
  }, [onLogout]);

  const load = useCallback(async (nextPage) => {
    const ticket = ++latest.current; // Ignore slow replies to an older search
    setState('loading');
    try {
      const result = await listRepairs(auth, { status, search, page: nextPage });
      if (ticket !== latest.current) return;
      page.current = nextPage;
      setData((old) => {
        const seen = new Set(nextPage ? old.items.map((r) => r.id) : []);
        return { ...result, items: [...(nextPage ? old.items : []), ...result.items.filter((r) => !seen.has(r.id))] };
      });
      setState('ready');
    } catch (e) {
      if (ticket !== latest.current) return;
      setState('failed');
      handleError(e);
    }
  }, [auth, status, search, handleError]);

  useEffect(() => {
    const timer = setTimeout(() => load(0), search ? 300 : 0);
    return () => clearTimeout(timer);
  }, [load, search]);

  const handleSaved = (saved) =>
    setData((old) => {
      const before = old.items.find((r) => r.id === saved.id).status;
      const counts = { ...old.counts };
      counts[before] = (counts[before] || 0) - 1;
      counts[saved.status] = (counts[saved.status] || 0) + 1;
      return { ...old, counts, items: old.items.map((r) => (r.id === saved.id ? saved : r)) };
    });

  const total = Object.values(data.counts).reduce((sum, n) => sum + n, 0);
  const filters = [['', 'All', total], ...Object.entries(STATUSES).map(([key, s]) => [key, s.short, data.counts[key] || 0])];

  return (
    <section className="wrap admin">
      <h1>Repair requests</h1>
      <div className="filters" role="group" aria-label="Filter by status">
        {filters.map(([key, label, count]) => (
          <button key={key} type="button" aria-pressed={status === key} onClick={() => setStatus(key)}>{label} <span>{count}</span></button>
        ))}
      </div>
      <div className="admin-tools field">
        <div>
          <label htmlFor="search">Search by name, phone, request number or area</label>
          <input id="search" type="search" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <button type="button" className="button button-line" onClick={() => load(0)} disabled={state === 'loading'}>Refresh</button>
      </div>
      {state === 'failed' && <p className="error error-box" role="alert">Couldn’t load requests. Press Refresh to try again.</p>}
      {state === 'ready' && data.items.length === 0 && (
        <p>{status || search ? 'No requests match.' : 'No requests yet. New ones from the website will appear here.'}</p>
      )}
      <ul className="jobs" aria-busy={state === 'loading'}>
        {data.items.map((repair) => (
          <RepairCard key={repair.id} repair={repair} auth={auth} onSaved={handleSaved} onError={handleError} />
        ))}
      </ul>
      {data.hasMore && (
        <button type="button" className="button button-line" onClick={() => load(page.current + 1)} disabled={state === 'loading'}>Show older requests</button>
      )}
    </section>
  );
}

export default function Admin() {
  usePageMeta('Shop admin');
  const [auth, setAuth] = useState(() => sessionStorage.getItem(STORAGE_KEY));
  const [notice, setNotice] = useState('');

  // Keep this page out of search results.
  useEffect(() => {
    const tag = document.createElement('meta');
    tag.name = 'robots';
    tag.content = 'noindex';
    document.head.appendChild(tag);
    return () => tag.remove();
  }, []);

  const login = (value) => {
    sessionStorage.setItem(STORAGE_KEY, value);
    setAuth(value);
  };
  const logout = useCallback((message = '') => {
    sessionStorage.removeItem(STORAGE_KEY);
    setNotice(message);
    setAuth(null);
  }, []);

  return (
    <>
      <header className="header">
        <div className="wrap header-row">
          <Link to="/" className="brand"><span className="brand-name">{business.name}</span></Link>
          {auth && <button type="button" className="button button-line button-small" onClick={() => logout()}>Sign out</button>}
        </div>
      </header>
      <main>{auth ? <Dashboard auth={auth} onLogout={logout} /> : <Login onLogin={login} notice={notice} />}</main>
    </>
  );
}
