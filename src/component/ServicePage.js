import React from 'react';
import { Link } from 'react-router-dom';
import business from '../business';
import services from '../services';
import usePageMeta from '../usePageMeta';
import { PhoneIcon } from './Art';

export const requestLink = (slug, problem) =>
  `/request-form?${new URLSearchParams(problem ? { service: slug, problem } : { service: slug })}`;

export default function ServicePage({ service }) {
  const { slug, name, intro, problems, tip, Art } = service;
  usePageMeta(`${name} in ${business.town}`, `${intro} Call ${business.name}, ${business.town}: ${business.phoneDisplay}.`);

  return (
    <>
      <section className="service-hero">
        <div className="wrap service-hero-grid">
          <div>
            <h1>{name}</h1>
            <p className="lead">{intro}</p>
            <div className="actions">
              <Link className="button" to={requestLink(slug)}>Request a repair</Link>
              <a className="button button-ghost" href={business.phoneLink}><PhoneIcon />{business.phoneDisplay}</a>
            </div>
          </div>
          <div className="single-shelf"><Art /></div>
        </div>
      </section>
      <section className="wrap section service-body">
        <div>
          <h2>What is it doing?</h2>
          <p>Choose the closest match and we’ll add it to your request.</p>
          <ul className="problem-list">
            {problems.map((problem) => (
              <li key={problem}><Link to={requestLink(slug, problem)}>{problem}</Link></li>
            ))}
            <li><Link to={requestLink(slug)}>Something else</Link></li>
          </ul>
        </div>
        <aside className="tip">
          <h2>Before you call</h2>
          <p>{tip}</p>
        </aside>
      </section>
      <nav className="wrap section other" aria-label="Other repairs">
        <h2>Other repairs</h2>
        <ul>
          {services.filter((s) => s.slug !== slug).map((s) => (
            <li key={s.slug}><Link to={`/${s.slug}`}>{s.name}</Link></li>
          ))}
        </ul>
      </nav>
    </>
  );
}
