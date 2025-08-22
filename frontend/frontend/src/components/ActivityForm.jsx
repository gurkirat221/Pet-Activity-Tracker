import React, { useState, useEffect } from 'react'

const API = 'http://localhost:4000/api';

export default function ActivityForm({ onSubmitted }) {
  const [petName, setPetName] = useState('Rex');
  const [type, setType] = useState('walk');
  const [duration, setDuration] = useState('');
  const [quantity, setQuantity] = useState('');
  const [datetimeISO, setDatetimeISO] = useState(() => new Date().toISOString().slice(0,16));
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!petName.trim()) e.petName = "Pet name required";
    if (!type) e.type = "Choose an activity type";
    if (type === 'walk' && (duration === '' || Number(duration) < 0)) e.duration = "Duration (mins) required";
    if ((type === 'meal' || type === 'medication') && (quantity === '' || Number(quantity) < 0)) e.quantity = "Quantity required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  useEffect(() => { validate(); }, [petName, type, duration, quantity]);

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const payload = {
      petName, type,
      duration: type==='walk' ? Number(duration) : undefined,
      quantity: (type==='meal'||type==='medication') ? Number(quantity) : undefined,
      datetimeISO: new Date(datetimeISO).toISOString()
    };
    const r = await fetch(`${API}/activities`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify(payload)
    });
    const j = await r.json();
    if (j.ok) {
      onSubmitted?.();
      if (type==='walk') setDuration('');
      else setQuantity('');
    } else {
      alert(j.error || "Failed to log activity");
    }
  };

  return (
    <form className="card" onSubmit={submit} noValidate>
      <h2 className="title">Log activity</h2>
      <label>Pet name</label>
      <input value={petName} onChange={e=>setPetName(e.target.value)} placeholder="e.g., Rex" />
      {errors.petName && <div className="error">{errors.petName}</div>}

      <div style={{height:8}} />

      <label>Activity type</label>
      <select value={type} onChange={e=>setType(e.target.value)}>
        <option value="walk">Walk</option>
        <option value="meal">Meal</option>
        <option value="medication">Medication</option>
      </select>
      {errors.type && <div className="error">{errors.type}</div>}

      {type==='walk' && (
        <>
          <div style={{height:8}} />
          <label>Duration (minutes)</label>
          <input type="number" min="0" value={duration} onChange={e=>setDuration(e.target.value)} placeholder="e.g., 30" />
          {errors.duration && <div className="error">{errors.duration}</div>}
        </>
      )}

      {(type==='meal' || type==='medication') && (
        <>
          <div style={{height:8}} />
          <label>Quantity</label>
          <input type="number" min="0" value={quantity} onChange={e=>setQuantity(e.target.value)} placeholder="e.g., 1" />
          {errors.quantity && <div className="error">{errors.quantity}</div>}
        </>
      )}

      <div style={{height:8}} />
      <label>Date & time</label>
      <input type="datetime-local" value={datetimeISO} onChange={e=>setDatetimeISO(e.target.value)} />

      <div style={{height:12}} />
      <button type="submit">Add</button>
    </form>
  )
}
