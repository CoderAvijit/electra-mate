import React from 'react';

// Decorative drawings. ".lit" parts switch on when the surrounding link is hovered.
const svg = { viewBox: '0 0 200 150', 'aria-hidden': true, focusable: 'false', className: 'art' };

export function TvArt() {
  return (
    <svg {...svg}>
      <rect x="22" y="22" width="156" height="98" rx="6" fill="#0a1430" />
      <rect className="lit" x="29" y="29" width="142" height="80" rx="2" fill="#3c5fb4" />
      <path d="M29 109V70L96 29h44L29 97z" fill="#fff" opacity=".14" />
      <circle cx="100" cy="114.500" r="1.800" fill="#ffb71b" />
      <path d="M58 120h10l-8 30H50zM132 120h10l8 30h-10z" fill="#0a1430" />
    </svg>
  );
}

export function AcArt() {
  return (
    <svg {...svg}>
      <rect x="16" y="34" width="168" height="56" rx="10" fill="#f5f7fb" />
      <path d="M16 72h168v8a10 10 0 0 1-10 10H26a10 10 0 0 1-10-10z" fill="#ccd6e8" />
      <rect x="32" y="77" width="136" height="5" rx="2.500" fill="#51648f" />
      <rect className="lit" x="146" y="46" width="22" height="11" rx="2" fill="#3c5fb4" />
      <g className="air" fill="none" stroke="#e4f1ff" strokeWidth="5" strokeLinecap="round">
        <path d="M58 102c-7 9 7 15 0 25" />
        <path d="M100 102c-7 9 7 15 0 25" />
        <path d="M142 102c-7 9 7 15 0 25" />
      </g>
    </svg>
  );
}

export function FridgeArt() {
  return (
    <svg {...svg}>
      <rect x="60" y="4" width="80" height="140" rx="8" fill="#e3e9f4" />
      <path d="M60 50h80" stroke="#93a3c2" strokeWidth="3" />
      <path d="M128 4h4a8 8 0 0 1 8 8v124a8 8 0 0 1-8 8h-4z" fill="#c3cee2" />
      <rect x="69" y="22" width="5" height="20" rx="2.500" fill="#51648f" />
      <rect x="69" y="60" width="5" height="36" rx="2.500" fill="#51648f" />
      <rect className="lit" x="94" y="18" width="20" height="10" rx="2" fill="#3c5fb4" />
      <path d="M68 144h12v6H68zM120 144h12v6h-12z" fill="#0a1430" />
    </svg>
  );
}

export function PhoneIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M6.600 10.800a15 15 0 0 0 6.600 6.600l2.200-2.200a1 1 0 0 1 1-.25 11.400 11.400 0 0 0 3.600.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.250.2 2.450.57 3.570a1 1 0 0 1-.25 1.020z"
      />
    </svg>
  );
}
