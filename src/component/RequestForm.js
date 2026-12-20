import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { sendRequest } from '../api';
import business from '../business';
import services from '../services';
import usePageMeta from '../usePageMeta';

// Accepts "98765 43210", "+91 98765-43210" or "098765 43210". Returns ten digits or null.
const tenDigits = (value) => {
  const match = value.replace(/[\s-]/g, '').match(/^(?:\+?91|0)?([6-9]\d{9})$/);
  return match ? match[1] : null;
};

export default function RequestForm() {
  usePageMeta('Request a repair', `Send a repair request to ${business.name}, ${business.town}.`);
  const [params] = useSearchParams();
  const chosen = services.find((s) => s.slug === params.get('service'));

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    location: '',
    serviceType: chosen ? chosen.name : '',
    message: params.get('problem') || '',
  });
  const [phoneError, setPhoneError] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const [trackingNumber, setTrackingNumber] = useState('');

  const handleChange = ({ target: { name, value } }) => {
    setForm((current) => ({ ...current, [name]: value }));
    if (name === 'phone') setPhoneError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const digits = tenDigits(form.phone);
    if (!digits) {
      setPhoneError('Enter a 10-digit mobile number, such as 98765 43210.');
      document.getElementById('phone').focus();
      return;
    }
    setStatus('sending');
    try {
      const saved = await sendRequest({ ...form, phone: `+91${digits}` });
      setTrackingNumber(saved.trackingNumber || '');
      setStatus('sent');
      window.scrollTo(0, 0);
    } catch (error) {
      setStatus('failed');
    }
  };

  if (status === 'sent') {
    return (
      <section className="wrap section form-page" role="status">
        <h1>Request sent</h1>
        <p className="lead">
          Thank you, {form.name}. We’ll contact you on {form.phone} about your request.
        </p>
        {trackingNumber && (
          <div className="ticket">
            <p>Your request number</p>
            <p className="ticket-number">{trackingNumber}</p>
            <p>Write it down or take a screenshot. You need it, with your phone number, to track the repair.</p>
            <Link className="button" to={`/track?number=${trackingNumber}`}>Track this repair</Link>
          </div>
        )}
        <p>Need to add something? Call <a href={business.phoneLink}>{business.phoneDisplay}</a>.</p>
      </section>
    );
  }

  const field = (name, label, props) => (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} value={form[name]} onChange={handleChange} required {...props} />
    </div>
  );

  return (
    <section className="wrap section form-page">
      <h1>Request a repair</h1>
      <p className="lead">
        Tell us what’s wrong and we’ll contact you. In a hurry?{' '}
        <a href={business.phoneLink}>Call {business.phoneDisplay}</a>.
      </p>
      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="serviceType">What needs repair?</label>
          <select id="serviceType" name="serviceType" value={form.serviceType} onChange={handleChange} required>
            <option value="">Choose one</option>
            {services.map((s) => <option key={s.slug}>{s.name}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="message">What is the problem?</label>
          <textarea id="message" name="message" rows="4" maxLength="500" value={form.message} onChange={handleChange} required />
        </div>
        {field('name', 'Your name', { type: 'text', autoComplete: 'name' })}
        <div className="field">
          <label htmlFor="phone">Mobile number</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={handleChange}
            aria-invalid={Boolean(phoneError)}
            aria-describedby={phoneError ? 'phone-error' : undefined}
            required
          />
          {phoneError && <p id="phone-error" className="error">{phoneError}</p>}
        </div>
        {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
        {field('location', 'Village or area', { type: 'text', autoComplete: 'address-level2' })}
        {status === 'failed' && (
          <p className="error error-box" role="alert">
            Your request wasn’t sent. Try again, or call{' '}
            <a href={business.phoneLink}>{business.phoneDisplay}</a>.
          </p>
        )}
        <button type="submit" className="button" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send request'}
        </button>
      </form>
    </section>
  );
}
