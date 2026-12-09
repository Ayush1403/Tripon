import React from "react";

/** TripOn mark: a lime paint blob with drips, and the name set at a tilt. Our own drawing. */
const Logo = ({ className = "h-14 w-auto" }) => (
  <svg viewBox="0 0 132 104" className={className} role="img" aria-label="TripOn">
    <g fill="#c9dd44">
      <path d="M66 8c14-6 30 2 38 12 9 3 19 10 18 22 6 7 6 18-1 25 2 12-8 22-20 22-8 9-23 11-33 5-11 7-27 4-33-6-12 0-21-10-19-21-8-6-9-19-2-26-1-13 11-22 23-21 6-9 19-15 29-12z" />
      <circle cx="18" cy="16" r="5" />
      <circle cx="9" cy="28" r="3" />
      <circle cx="120" cy="88" r="5" />
      <circle cx="128" cy="76" r="3" />
      <path d="M40 92c2 4 2 8-1 9s-5-3-3-7l4-2z" />
      <path d="M96 12c3-4 7-5 8-2s-2 6-6 5l-2-3z" />
    </g>
    <g transform="rotate(-8 66 52)" fill="#223c36" fontFamily="Anton, 'Arial Narrow', sans-serif">
      <text x="66" y="50" textAnchor="middle" fontSize="30">TRIP</text>
      <text x="70" y="80" textAnchor="middle" fontSize="30">ON</text>
    </g>
  </svg>
);

export default Logo;
