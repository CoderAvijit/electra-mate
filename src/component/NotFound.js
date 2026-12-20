import React from 'react';
import { Link } from 'react-router-dom';
import usePageMeta from '../usePageMeta';

export default function NotFound() {
  usePageMeta('Page not found');
  return (
    <section className="wrap section">
      <h1>We can’t find that page</h1>
      <p>The link may be old or mistyped.</p>
      <Link className="button" to="/">Go to the home page</Link>
    </section>
  );
}
