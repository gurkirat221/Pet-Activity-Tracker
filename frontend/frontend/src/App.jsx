import React, { useEffect, useState } from 'react'
import ActivityForm from './components/ActivityForm.jsx'
import SummaryCard from './components/SummaryCard.jsx'
import Chatbot from './components/Chatbot.jsx'

const API = 'http://localhost:4000/api';

function useTodaySummary() {
  const [summary, setSummary] = useState({
    totalWalkMins: 0,
    meals: 0,
    meds: 0,
    lastPet: 'Rex',
    dateISO: new Date().toISOString()
  });

  const fetchSummary = async () => {
    try {
      const r = await fetch(`${API}/activities/summary/today`);
      const j = await r.json();
      setSummary(j);
    } catch (e) {
      console.error("Failed to fetch summary", e);
    }
  };

  // fetch initially + refresh every 4s
  useEffect(() => {
    fetchSummary();
    const t = setInterval(fetchSummary, 4000);
    return () => clearInterval(t);
  }, []);

  return { summary, refresh: fetchSummary };
}

export default function App() {
  const { summary, refresh } = useTodaySummary();
  const [promptShown, setPromptShown] = useState(false);

  // check for walk reminder
  useEffect(() => {
    const now = new Date();
    if (now.getHours() >= 18 && summary.totalWalkMins === 0 && !promptShown) {
      const banner = document.getElementById('exercise-banner');
      if (banner) banner.classList.add('show');
      setPromptShown(true);
    }
  }, [summary]);

  return (
    <div className="container">
      <div id="exercise-banner" className="banner">
        {summary.lastPet || 'Rex'} still needs exercise today!
      </div>

      <ActivityForm onSubmitted={refresh} />
      <SummaryCard summary={summary} />
      <Chatbot />
    </div>
  )
}
