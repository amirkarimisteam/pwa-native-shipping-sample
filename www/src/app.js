import { addHabit, toggleToday, streak, isoToday } from "./habits.js";

const STORAGE_KEY = "habits.v1";
let habits = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
}

function render() {
  const list = document.getElementById("habit-list");
  list.innerHTML = "";
  const today = isoToday();
  for (const h of habits) {
    const li = document.createElement("li");
    const done = h.doneDates.includes(today);
    li.className = done ? "done" : "";
    li.innerHTML = `
      <span>${h.name}</span>
      <span class="streak">🔥 ${streak(h, today)}</span>
      <button data-id="${h.id}">${done ? "انجام شد" : "ثبت امروز"}</button>
    `;
    list.appendChild(li);
  }
}

document.getElementById("add-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("habit-name");
  habits = addHabit(habits, input.value);
  input.value = "";
  save();
  render();
});

document.getElementById("habit-list").addEventListener("click", (e) => {
  const id = e.target.dataset.id;
  if (!id) return;
  habits = toggleToday(habits, id);
  save();
  render();
  import("./native.js").then((n) => n.hapticOnComplete());
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/sw.js");
}

render();
