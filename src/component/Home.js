import React from 'react';
import { Link } from 'react-router-dom';
import business from '../business';
import services from '../services';
import usePageMeta from '../usePageMeta';
import { PhoneIcon } from './Art';
import { requestLink } from './ServicePage';
import RepairCarousel from './RepairCarousel';
import Visit from './Visit';
import acImage from './images/ac-maintenance.jpg';
import tvImage from './images/tv-repair.jpg';
import fridgeImage from './images/refrigerator-fixes.jpg';

const images = [acImage, tvImage, fridgeImage];

export default function Home() {
  usePageMeta(`TV, AC and fridge repair in ${business.town}`, `${business.name} repairs TVs, air conditioners and refrigerators in ${business.town}, West Bengal. Call ${business.phoneDisplay}.`);
  return <>
    <section className="hero"><div className="wrap hero-grid">
      <div className="hero-copy"><p className="eyebrow">LOCAL APPLIANCE REPAIR · {business.town.toUpperCase()}</p><h1>Back to working.<br/><em>Back to life.</em></h1><p className="lead">Practical repairs for your AC, television and refrigerator, from a local team you can reach directly.</p><div className="actions"><Link className="button" to="/request-form">Request a repair <span aria-hidden="true">↗</span></Link><a className="button button-ghost" href={business.phoneLink}><PhoneIcon/> Call {business.phoneDisplay}</a></div><p className="hero-note">Tell us what happened. We’ll help you take the next step.</p></div>
      <div className="hero-visual"><RepairCarousel/></div>
    </div></section>
    <section className="wrap section services-section" aria-labelledby="services-title"><div className="section-heading"><div><p className="eyebrow">WHAT WE REPAIR</p><h2 id="services-title">The essentials, in capable hands.</h2></div><p>Choose your appliance to see common problems and send us the details.</p></div><div className="service-cards">{services.map((service, i) => <Link className="service-card" to={`/${service.slug}`} key={service.slug}><div className="service-card-image"><img src={images[i]} alt="" loading="lazy"/></div><div className="service-card-content"><span className="card-index">0{i+1} / SERVICE</span><h3>{service.name}</h3><span className="card-arrow" aria-hidden="true">↗</span></div></Link>)}</div></section>
    <section className="problems-section"><div className="wrap section"><div className="section-heading"><div><p className="eyebrow">START WITH THE SYMPTOM</p><h2>What’s going wrong?</h2></div><p>Pick the closest match. We’ll add it to your repair request.</p></div><div className="problem-grid">{services.map(({slug,name,problems}) => <div className="problem-group" key={slug}><h3>{name}</h3><ul className="problem-list">{problems.map(problem => <li key={problem}><Link to={requestLink(slug,problem)}>{problem}<span aria-hidden="true">↗</span></Link></li>)}</ul></div>)}</div></div></section>
    <section className="steps"><div className="wrap section"><p className="eyebrow">SIMPLE FROM THE START</p><h2>How it works</h2><ol><li><h3>Tell us what happened</h3><p>Call us or send a request with your appliance, phone number and area.</p></li><li><h3>We talk it through</h3><p>We’ll ask about the fault and agree with you on the next step.</p></li><li><h3>We get to work</h3><p>Once you agree to the work, we carry out the repair.</p></li></ol></div></section>
    <Visit/>
  </>;
}
