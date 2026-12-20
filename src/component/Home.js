import React from 'react';
import { Link } from 'react-router-dom';
import business from '../business';
import services from '../services';
import usePageMeta from '../usePageMeta';
import { PhoneIcon } from './Art';
import { requestLink } from './ServicePage';
import Visit from './Visit';

export default function Home() {
  usePageMeta(
    `TV, AC and fridge repair in ${business.town}`,
    `${business.name} repairs TVs, air conditioners and refrigerators in ${business.town}, West Bengal. Call ${business.phoneDisplay}.`
  );

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>Stopped working? Let’s get it fixed.</h1>
            <p className="lead">
              TV, AC and refrigerator repair from your local shop in {business.town}.
            </p>
            <div className="actions">
              <a className="button" href={business.phoneLink}><PhoneIcon />Call {business.phoneDisplay}</a>
              <Link className="button button-ghost" to="/request-form">Request a repair</Link>
            </div>
          </div>
          <ul className="shelf" aria-label="Our repair services">
            {services.map(({ slug, name, Art }) => (
              <li key={slug}>
                <Link to={`/${slug}`}><Art /><span className="shelf-tag">{name}</span></Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="problems-title">
        <h2 id="problems-title">What is it doing?</h2>
        <p className="section-intro">Choose the problem and we’ll start your request with it.</p>
        <div className="problem-grid">
          {services.map(({ slug, name, problems }) => (
            <div key={slug}>
              <h3>{name}</h3>
              <ul className="problem-list">
                {problems.map((problem) => (
                  <li key={problem}><Link to={requestLink(slug, problem)}>{problem}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="steps" aria-labelledby="steps-title">
        <div className="wrap">
          <h2 id="steps-title">How a repair works</h2>
          <ol>
            <li><h3>Tell us the problem</h3><p>Call, or send the request form with your phone number and area.</p></li>
            <li><h3>We contact you</h3><p>We ask about the fault and agree with you what happens next.</p></li>
            <li><h3>We fix it</h3><p>Once you’ve agreed to the work, we carry out the repair.</p></li>
          </ol>
        </div>
      </section>

      <Visit />
    </>
  );
}
