import React from 'react';

/**
 * Pattern & Graphic Language icons and tiles from MODERN FOLK Brand Guidelines V1.0 (Panel 01 & Panel 07)
 */

export function LotusPillarIcon({ className = 'w-6 h-6', color = '#43501D' }) {
  return (
    <svg viewBox="0 0 36 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M18 4C15.2 9.5 14 14.8 18 22C22 14.8 20.8 9.5 18 4Z"
        stroke={color}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M18 22C13 19.5 9.5 14.5 9 8.5C13 10.5 16 14 18 22Z"
        stroke={color}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M18 22C23 19.5 26.5 14.5 27 8.5C23 10.5 20 14 18 22Z"
        stroke={color}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M18 22C11.5 22 6.5 19.5 4 15C8.5 15.2 13.5 17.5 18 22Z"
        stroke={color}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M18 22C24.5 22 29.5 19.5 32 15C27.5 15.2 22.5 17.5 18 22Z"
        stroke={color}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SeigaihaWavesIcon({ className = 'w-6 h-6', color = '#43501D' }) {
  return (
    <svg viewBox="0 0 36 26" fill="none" className={className} aria-hidden="true">
      <path d="M2 20C5.5 13 12.5 13 16 20" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M5.5 22C7.8 17.5 10.2 17.5 12.5 22" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M18 20C21.5 13 28.5 13 32 20" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M21.5 22C23.8 17.5 26.2 17.5 28.5 22" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M10 14C13.5 7 20.5 7 24 14" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M13.5 16C15.8 11.5 18.2 11.5 20.5 16" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function BotanicalLeafIcon({ className = 'w-6 h-6', color = '#43501D' }) {
  return (
    <svg viewBox="0 0 32 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 24C16 14 20 8 27 5C25 14 21.5 19.5 16 22Z"
        stroke={color}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M16 22C10.5 19.5 7 14 5 5C12 8 16 14 16 24Z"
        stroke={color}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M16 24V26" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function MortarPestleIcon({ className = 'w-6 h-6', color = '#43501D' }) {
  return (
    <svg viewBox="0 0 32 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M6 12H24C23.2 19.5 19.5 23 15 23C10.5 23 6.8 19.5 6 12Z"
        fill={color}
        fillOpacity="0.12"
        stroke={color}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M10 25H20" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M18 12L25 5" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function OpenBookIcon({ className = 'w-6 h-6', color = '#43501D' }) {
  return (
    <svg viewBox="0 0 34 26" fill="none" className={className} aria-hidden="true">
      <path
        d="M5 11L15 5L29 9L19 15.5L5 11Z"
        stroke={color}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M5 15L19 19.5L29 13" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 18.5L19 23L29 16.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TerracottaHorizonSunTile({ className = 'w-full h-24' }) {
  return (
    <svg viewBox="0 0 120 90" fill="none" className={className} aria-hidden="true">
      <path d="M36 52C36 38.745 46.745 28 60 28C73.255 28 84 38.745 84 52H36Z" fill="#C65A24" />
      <path d="M22 54H98" stroke="#C65A24" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M36 62H84" stroke="#C65A24" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M48 70H72" stroke="#C65A24" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function AsianCloudTile({ className = 'w-full h-24' }) {
  return (
    <svg viewBox="0 0 120 90" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 38C24 33 28 30 33 30C35.5 25 41 24 46 26.5C49 28 51 31 51 34H62C66 34 68 38.5 64.5 41H28C25.5 41 24 39.8 24 38Z"
        stroke="#43501D"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M54 62C54 57.5 58 54.5 62.5 54.5C65 50 70.5 49 75 51.5C78 53 79.5 55.5 79.5 58.5H89C93 58.5 95 62.5 91.5 65H58C55.5 65 54 63.8 54 62Z"
        stroke="#43501D"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
