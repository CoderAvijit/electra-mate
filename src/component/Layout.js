import React, { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import business from '../business';
import services from '../services';
import avatar from './images/avatar.jpg';
import { PhoneIcon } from './Art';

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="header">
      <div className="wrap header-row">
        <Link to="/" className="brand">
          <span className="brand-name">{business.name}</span>
          <span className="brand-bengali" lang="bn">{business.nameBengali}</span>
        </Link>
        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className={open ? 'nav nav-open' : 'nav'} aria-label="Main">
          {services.map(({ slug, short, name }) => (
            <NavLink key={slug} to={`/${slug}`} aria-label={name}>{short}</NavLink>
          ))}
          <NavLink to="/track">Track repair</NavLink>
          <NavLink to="/admin">Admin</NavLink>
          <a className="nav-phone" href={business.phoneLink}><PhoneIcon />{business.phoneDisplay}</a>
          <Link className="button button-small" to="/request-form">Request a repair</Link>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <div>
          <p className="footer-name">{business.name}</p>
          <p>{business.street}, {business.town}, {business.region}</p>
          {business.hours && <p>{business.hours}</p>}
        </div>
        <p>
          <a href={business.phoneLink}>{business.phoneDisplay}</a><br />
          <a href={`mailto:${business.email}`}>{business.email}</a>
        </p>
        <p className="credit">
          <img src={avatar} alt="" width="40" height="40" />
          <span>Coded and developed by Avijit Rana</span>
        </p>
      </div>
    </footer>
  );
}

export default function Layout() {
  const { pathname } = useLocation();

  // Braces matter: newer browsers return a promise from scrollTo, which React would treat as a cleanup.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main"><Outlet /></main>
      <Footer />
      {pathname !== '/admin' && <div className="action-bar">
        <a className="button button-light" href={business.phoneLink}><PhoneIcon />Call</a>
        {business.whatsapp && (
          <a className="button button-light" href={`https://wa.me/${business.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        )}
        {pathname !== '/request-form' && (
          <Link className="button" to="/request-form">Request</Link>
        )}
      </div>}
    </>
  );
}
