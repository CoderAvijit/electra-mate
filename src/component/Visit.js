import React from 'react';
import business from '../business';
import { PhoneIcon } from './Art';

export default function Visit() {
  return (
    <section className="visit" aria-labelledby="visit-title">
      <div className="wrap visit-grid">
        <div>
          <h2 id="visit-title">Come to the shop</h2>
          <address>
            {business.street}<br />
            {business.town}<br />
            {business.region}
          </address>
          {business.hours && <p><strong>{business.hours}</strong></p>}
          <p>We also sell electrical and electronic goods, and delivery is available. Call to check what is in stock.</p>
          <div className="actions">
            <a className="button" href={business.directionsUrl} target="_blank" rel="noopener noreferrer">Get directions</a>
            <a className="button button-line" href={business.phoneLink}><PhoneIcon />{business.phoneDisplay}</a>
            {business.whatsapp && (
              <a className="button button-line" href={`https://wa.me/${business.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            )}
          </div>
        </div>
        <iframe
          className="map"
          title={`Map showing ${business.name}`}
          src={business.mapEmbedUrl}
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </section>
  );
}
