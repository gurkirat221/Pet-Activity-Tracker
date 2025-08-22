import React from 'react'
import ProgressRing from './ProgressRing.jsx'

export default function SummaryCard({ summary }) {
  const goal = 60;
  return (
    <div className="card">
      <h2 className="title">Today’s summary</h2>
      <div className="row" style={{alignItems:'center'}}>
        <div style={{flex:'0 0 130px', display:'grid', placeItems:'center'}}>
          <ProgressRing value={summary.totalWalkMins} max={goal} />
        </div>
        <div>
          <div><strong>Walk time:</strong> {summary.totalWalkMins} min</div>
          <div><strong>Meals:</strong> {summary.meals}</div>
          <div><strong>Medications:</strong> {summary.meds}</div>
          <div style={{fontSize:'.9rem', color:'var(--muted)', marginTop:6}}>
            Goal: {goal} min
          </div>
        </div>
      </div>
    </div>
  )
}
