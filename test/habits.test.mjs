import { test } from "node:test";
import assert from "node:assert/strict";
import { addHabit, toggleToday, streak } from "../www/src/habits.js";

test("addHabit rejects empty names", () => {
  assert.throws(() => addHabit([], "   "));
});

test("addHabit appends a habit with no done dates", () => {
  const habits = addHabit([], "Read");
  assert.equal(habits.length, 1);
  assert.equal(habits[0].name, "Read");
  assert.deepEqual(habits[0].doneDates, []);
});

test("toggleToday adds then removes today's date", () => {
  let habits = addHabit([], "Read");
  const id = habits[0].id;
  habits = toggleToday(habits, id, "2026-12-30");
  assert.deepEqual(habits[0].doneDates, ["2026-12-30"]);
  habits = toggleToday(habits, id, "2026-12-30");
  assert.deepEqual(habits[0].doneDates, []);
});

test("streak is 0 if today is not done", () => {
  const habit = { doneDates: ["2026-12-28"] };
  assert.equal(streak(habit, "2026-12-30"), 0);
});

test("streak counts consecutive days ending today", () => {
  const habit = { doneDates: ["2026-12-28", "2026-12-29", "2026-12-30"] };
  assert.equal(streak(habit, "2026-12-30"), 3);
});

test("streak stops at the first gap", () => {
  const habit = { doneDates: ["2026-12-27", "2026-12-29", "2026-12-30"] };
  assert.equal(streak(habit, "2026-12-30"), 2);
});
