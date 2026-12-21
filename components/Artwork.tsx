import React from 'react';

export function Greeting() {
  return (
    <h1 className="display" lang="en">
      <span className="hello">
        Hi, I’m
        <svg viewBox="0 0 44 45" fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden="true">
          <path d="M6 23Q7 15 11 5M17 29Q23 20 34 12M23 40Q30 37 40 36" strokeWidth="4.5" />
        </svg>
      </span>{' '}
      <span className="name">Chen<span>YY</span><span className="period">.</span></span>
    </h1>
  );
}

function Beacon() {
  return (
    <svg className="beacon" viewBox="0 0 1418 1109" aria-hidden="true">
      <defs>
        <linearGradient id="beam" gradientUnits="userSpaceOnUse" x1="1084" y1="290" x2="790" y2="140">
          <stop stopColor="currentColor" stopOpacity=".55" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="lamp">
          <stop stopColor="#fff" />
          <stop offset=".17" stopColor="#ffe2a0" />
          <stop offset=".45" stopColor="#ffb555" stopOpacity=".3" />
          <stop offset="1" stopColor="#ff9a37" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path className="beam" fill="url(#beam)" d="M1084 290 793 17Q750 87 742 207Z" />
      <circle className="glow" cx="1084" cy="290" r="54" fill="url(#lamp)" />
      <text x="912" y="193" textAnchor="middle" fill="currentColor">1069</text>
    </svg>
  );
}

export function Seascape({ signal }: { signal: number }) {
  return (
    <figure className="seascape" role="img" aria-label="卷成漩涡的海浪与远处的灯塔">
      <img className="day" src="/tide-day.webp" width="1418" height="1109" alt="" />
      <img className="night" src="/tide-night.webp" width="1418" height="1109" alt="" />
      {signal > 0 && <Beacon key={signal} />}
    </figure>
  );
}
