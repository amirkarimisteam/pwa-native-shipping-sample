// Pure logic, no DOM/Capacitor import here — this is what test/habits.test.mjs exercises directly.

export function addHabit(habits, name) {
  const trimmed = name.trim();
  if (!trimmed) throw new Error("habit name is required");
  return [...habits, { id: crypto.randomUUID(), name: trimmed, doneDates: [] }];
}

export function toggleToday(habits, id, today = isoToday()) {
  return habits.map((h) => {
    if (h.id !== id) return h;
    const doneDates = h.doneDates.includes(today)
      ? h.doneDates.filter((d) => d !== today)
      : [...h.doneDates, today];
    return { ...h, doneDates };
  });
}

// current streak of consecutive days up to and including `today`, 0 if today isn't done.
export function streak(habit, today = isoToday()) {
  if (!habit.doneDates.includes(today)) return 0;
  const done = new Set(habit.doneDates);
  let count = 0;
  let cursor = new Date(today + "T00:00:00Z");
  while (done.has(toIso(cursor))) {
    count++;
    cursor = new Date(cursor.getTime() - 86400000);
  }
  return count;
}

export function isoToday() {
  return toIso(new Date());
}

function toIso(d) {
  return d.toISOString().slice(0, 10);
}
