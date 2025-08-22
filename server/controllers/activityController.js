import { z } from "zod";

let activities = []; // in-memory

const ActivitySchema = z.object({
  petName: z.string().min(1, "Pet name required"),
  type: z.enum(["walk", "meal", "medication"]),
  duration: z.number().int().nonnegative().optional(),
  quantity: z.number().nonnegative().optional(),
  datetimeISO: z.string().datetime().optional(),
});

const isSameLocalDay = (d) => {
  const now = new Date();
  const local = new Date(d);
  return (
    now.getFullYear() === local.getFullYear() &&
    now.getMonth() === local.getMonth() &&
    now.getDate() === local.getDate()
  );
};

export const createActivity = (req, res) => {
  try {
    const parsed = ActivitySchema.parse(req.body);
    if (!parsed.duration && !parsed.quantity) {
      return res.status(400).json({ error: "Provide duration or quantity." });
    }
    const nowISO = new Date().toISOString();
    const act = {
      id: crypto.randomUUID(),
      petName: parsed.petName.trim(),
      type: parsed.type,
      duration: parsed.duration ?? null,
      quantity: parsed.quantity ?? null,
      datetimeISO: parsed.datetimeISO ?? nowISO,
    };
    activities.push(act);
    res.status(201).json({ ok: true, activity: act });
  } catch (e) {
    res.status(400).json({ error: e?.message || "Invalid payload" });
  }
};

export const listActivities = (req, res) => {
  const { date } = req.query;
  if (!date) return res.json({ activities });
  const filtered = activities.filter(a => {
    const d = new Date(a.datetimeISO);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth()+1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    const localStr = `${yyyy}-${mm}-${dd}`;
    return localStr === date;
  });
  res.json({ activities: filtered });
};

export const todaySummary = (_req, res) => {
  let totalWalkMins = 0, meals = 0, meds = 0, lastPet = "Rex";
  const todays = activities.filter(a => isSameLocalDay(a.datetimeISO));
  todays.forEach(a => {
    lastPet = a.petName || lastPet;
    if (a.type === "walk") totalWalkMins += a.duration || 0;
    if (a.type === "meal") meals += 1;
    if (a.type === "medication") meds += 1;
  });
  res.json({ dateISO: new Date().toISOString(), totalWalkMins, meals, meds, lastPet });
};

export const _activities = activities; // for shared use
export const _isSameLocalDay = isSameLocalDay;