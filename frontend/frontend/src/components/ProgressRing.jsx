import React from 'react'

export default function ProgressRing({ value=0, max=60 }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const pct = Math.min(1, value / max);
  const dash = `${circumference * pct} ${circumference}`;
  return (
    <div className="ring">
      <svg width="120" height="120">
        <circle cx="60" cy="60" r={radius} fill="none" stroke="#e5e7eb" strokeWidth="12" />
        <circle cx="60" cy="60" r={radius} fill="none" stroke="#2b8a3e" strokeWidth="12" strokeDasharray={dash}>
          <animate attributeName="stroke-dasharray" dur="0.6s" to={dash} fill="freeze" />
        </circle>
      </svg>
      <div className="num">{Math.round(pct*100)}%</div>
    </div>
  )
}
