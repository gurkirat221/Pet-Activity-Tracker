import { _activities, _isSameLocalDay } from "./activityController.js";

let chatSessions = {};

export const chatHandler = (req, res) => {
  const { sessionId, message } = req.body || {};
  if (!sessionId || !message) {
    return res.status(400).json({ error: "sessionId and message required" });
  }
  if (!chatSessions[sessionId]) chatSessions[sessionId] = [];

  const history = chatSessions[sessionId];
  history.push({ role: "user", content: message, timestamp: Date.now() });

  const todays = _activities.filter(a => _isSameLocalDay(a.datetimeISO));
  const totalWalkMins = todays.filter(a => a.type === "walk").reduce((s,a)=>s+(a.duration||0), 0);
  const meals = todays.filter(a => a.type === "meal").length;
  const meds = todays.filter(a => a.type === "medication").length;
  const lastPet = todays.length ? todays[todays.length-1].petName : "Rex";

  let reply = "";
  const m = message.toLowerCase();
  if (m.includes("walk")) {
    reply = `${lastPet} has been walked for ${totalWalkMins} minute(s) today.`;
    if (totalWalkMins === 0) reply += " No walks yet—try to take a quick stroll!";
  } else if (m.includes("meal") || m.includes("food") || m.includes("feed")) {
    reply = `${lastPet} has had ${meals} meal(s) today.`;
  } else if (m.includes("med")) {
    reply = `${lastPet} has received ${meds} medication dose(s) today.`;
  } else if (m.includes("hello") || m.includes("hi")) {
    reply = `Hi! I'm your pet helper. Ask me about walks, meals, meds, or log a new activity.`;
  } else {
    const lastUser = [...history].reverse().find(h => h.role === "user" && h.content !== message);
    if (lastUser) {
      reply = `I remember you said: '${lastUser.content}'. For today: walks ${totalWalkMins}m, meals ${meals}, meds ${meds}.`;
    } else {
      reply = `For today: walks ${totalWalkMins}m, meals ${meals}, meds ${meds}.`;
    }
  }

  history.push({ role: "assistant", content: reply, timestamp: Date.now() });
  res.json({ reply, history });
};