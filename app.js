// My Board: tasks and daily habits. Plain JavaScript, no server; data lives in this browser (localStorage).

const TASKS_KEY = "myboard.tasks";
const HABITS_KEY = "myboard.habits";
const CATEGORIES = ["Work", "Learning", "Home", "Health"];
const DEFAULT_CATEGORY = "Health"; // R12: new tasks start in Health
const HABITS = ["Water", "Walk", "Read", "Sleep"];

// ---------- dates ----------

function todayISO(now = new Date()) {
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${m}-${d}`;
}

function addDays(iso, days) {
  const d = new Date(iso + "T00:00:00");
  d.setDate(d.getDate() + days);
  return todayISO(d);
}

function formatDue(iso) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

// ---------- tasks ----------

function nextTaskId(tasks) {
  const max = tasks.reduce((n, t) => Math.max(n, Number(t.id.slice(2)) || 0), 0);
  return "t-" + String(max + 1).padStart(4, "0");
}

function addTask(tasks, { title, due, category, note }) {
  const cleanTitle = (title || "").trim();
  if (!cleanTitle) return tasks; // R1: a task with an empty title is not saved
  const task = {
    id: nextTaskId(tasks),
    title: cleanTitle,
    due: due || todayISO(),
    category: category || DEFAULT_CATEGORY,
    status: "todo",
    note: note || "",
    done_at: "",
    deleted: false,
  };
  return [...tasks, task];
}

function setDone(tasks, id, done, today = todayISO()) {
  return tasks.map((t) => (t.id === id ? { ...t, status: done ? "done" : "todo", done_at: done ? today : "" } : t));
}

function deleteTask(tasks, id) {
  return tasks.map((t) => (t.id === id ? { ...t, deleted: true } : t));
}

function sortTasks(tasks, by = "due") {
  if (by === "title") {
    return [...tasks].sort((a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: "base" }));
  }
  return [...tasks].sort((a, b) => a.due.localeCompare(b.due)); // R3: ISO dates sort by date
}

function searchTasks(tasks, query) {
  const q = (query || "").trim().toLowerCase(); // R5: whatever the letter case; titles are trimmed too
  if (!q) return tasks;
  return tasks.filter((t) => t.title.toLowerCase().includes(q));
}

function filterByCategory(tasks, category) {
  if (!category) return tasks; // R7: an empty category means "All categories"
  return tasks.filter((t) => t.category === category);
}

function isOverdue(task, today = todayISO()) {
  return task.status !== "done" && task.due < today; // R4: ISO dates compare as strings
}

function openCount(tasks) {
  return tasks.filter((t) => !t.deleted && t.status !== "done").length; // R13: still open = not done, not deleted
}

// R14: open tasks (not done, not deleted) per category, over the whole board, e.g. { Work: 3, Learning: 1, ... }
function openCountByCategory(tasks) {
  const counts = Object.fromEntries(CATEGORIES.map((c) => [c, 0]));
  for (const t of tasks) if (!t.deleted && t.status !== "done" && Object.hasOwn(counts, t.category)) counts[t.category]++;
  return counts;
}

function doneToday(tasks, today = todayISO()) {
  return tasks.filter((t) => !t.deleted && t.status === "done" && t.done_at === today).length; // R8: a deleted task no longer counts
}

// ---------- import (R11) ----------

// Splits CSV text into rows of fields. Handles quoted fields ("a, b" and "say ""hi"""), CRLF and a leading BOM.
function parseCSV(text) {
  const rows = [];
  let row = [], field = "", quoted = false;
  text = text.replace(/^﻿/, "");
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); rows.push(row); row = []; field = "";
    } else field += c;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => r.some((f) => f.trim() !== ""));
}

function isISODate(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  return todayISO(new Date(s + "T00:00:00")) === s; // rejects 2027-02-30 and the like
}

// Adds the tasks of a CSV with a header row (title, due, category, note; any order, extra columns ignored).
// Each row is checked: it needs a title, a YYYY-MM-DD due date and one of CATEGORIES. A task whose title and
// due date are already on the board (or earlier in the file) is skipped. Returns the new list and a report.
function importTasks(tasks, csvText) {
  const [header = [], ...rows] = parseCSV(csvText);
  const col = Object.fromEntries(header.map((h, i) => [h.trim().toLowerCase(), i]));
  if (!("title" in col) || !("due" in col)) {
    return { tasks, added: 0, skipped: [{ line: 1, title: "", reason: "the header needs title and due columns" }] };
  }
  const key = (title, due) => title.trim().toLowerCase() + "|" + due;
  const seen = new Set(tasks.filter((t) => !t.deleted).map((t) => key(t.title, t.due)));
  const get = (r, name) => (name in col ? (r[col[name]] || "").trim() : "");
  const skipped = [];
  let added = 0;
  rows.forEach((r, i) => {
    const line = i + 2;
    const title = get(r, "title"), due = get(r, "due"), note = get(r, "note");
    const category = CATEGORIES.find((c) => c.toLowerCase() === get(r, "category").toLowerCase());
    let reason = "";
    if (!title) reason = "no title";
    else if (!isISODate(due)) reason = `due date "${due}" is not YYYY-MM-DD`;
    else if (!category) reason = `unknown category "${get(r, "category")}"`;
    else if (seen.has(key(title, due))) reason = "already on the board";
    if (reason) { skipped.push({ line, title, reason }); return; }
    seen.add(key(title, due));
    tasks = addTask(tasks, { title, due, category, note });
    added++;
  });
  return { tasks, added, skipped };
}

// ---------- export (R9) ----------

const CSV_COLUMNS = ["title", "due", "category", "note", "status"];

// Quotes a field when it holds a comma, a quote or a line break, the way parseCSV reads it back.
function csvField(value) {
  const s = String(value ?? "");
  return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

// The tasks on the board (deleted ones left out) as CSV with a header row that importTasks can read back.
function toCSV(tasks) {
  const rows = tasks.filter((t) => !t.deleted).map((t) => CSV_COLUMNS.map((c) => csvField(t[c])).join(","));
  return [CSV_COLUMNS.join(","), ...rows].join("\n") + "\n";
}

// ---------- habits ----------

function markHabit(habits, id, day) {
  return habits.map((h) => (h.id === id && !h.days.includes(day) ? { ...h, days: [...h.days, day] } : h));
}

function streak(habit, today = todayISO()) {
  const days = habit.days;
  if (!days.length) return 0;
  let count = 0;
  let expected = days[days.length - 1] === today ? today : addDays(today, -1);
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i] !== expected) break;
    count++;
    expected = addDays(expected, -1);
  }
  return count;
}

// R18: "1 day", otherwise "N days".
function streakLabel(days) {
  return days === 1 ? "1 day" : `${days} days`;
}

// R15: every habit is ticked for the given day.
function allDoneToday(habits, today = todayISO()) {
  return habits.length > 0 && habits.every((h) => h.days.includes(today));
}

// R15: the days in a row, today included, on which every habit was ticked.
function allHabitsStreak(habits, today = todayISO()) {
  let count = 0;
  for (let day = today; allDoneToday(habits, day); day = addDays(day, -1)) count++;
  return count;
}

// R17: the Habit Hop address, with one orb for each habit ticked on the given day.
function habitHopURL(habits, today = todayISO()) {
  const ticked = habits.filter((h) => h.days.includes(today)).map((h) => encodeURIComponent(h.name));
  return "games/habit-hop/index.html?habits=" + ticked.join(",");
}

// ---------- storage ----------

function load(storage = localStorage) {
  const tasks = JSON.parse(storage.getItem(TASKS_KEY) || "null");
  const habits = JSON.parse(storage.getItem(HABITS_KEY) || "null");
  return { tasks: tasks || sampleTasks(), habits: habits || HABITS.map((name) => ({ id: "h-" + name.toLowerCase(), name, days: [] })) };
}

function save(state, storage = localStorage) {
  storage.setItem(TASKS_KEY, JSON.stringify(state.tasks));
  storage.setItem(HABITS_KEY, JSON.stringify(state.habits));
}

function sampleTasks(today = todayISO()) {
  let tasks = [];
  const add = (title, inDays, category, note = "") => (tasks = addTask(tasks, { title, due: addDays(today, inDays), category, note }));
  add("Review pull request #12", -2, "Work");
  add("Renew the domain", -1, "Home", "Expires at the end of the month");
  add("Prepare the sprint demo", 1, "Work");
  add("Read the git chapter", 3, "Learning");
  add("Back up the laptop", 9, "Home");
  add("Update my CV", 12, "Learning");
  add("Answer the team survey", 0, "Work");
  return tasks;
}

// ---------- the page ----------

function render(state, query, category, sortBy) {
  const list = document.getElementById("tasks");
  list.innerHTML = "";
  const notDeleted = state.tasks.filter((t) => !t.deleted);
  const sorted = sortTasks(notDeleted, sortBy);
  const matchingSearch = searchTasks(sorted, query);
  const visible = filterByCategory(matchingSearch, category);
  for (const t of visible) {
    const li = document.createElement("li");
    li.className = "task" + (t.status === "done" ? " done" : "") + (isOverdue(t) ? " overdue" : "");
    li.innerHTML = `
      <input type="checkbox" ${t.status === "done" ? "checked" : ""} aria-label="Done">
      <span class="title"></span>
      <span class="category">${t.category}</span>
      <span class="due">${formatDue(t.due)}</span>
      <button class="delete" aria-label="Delete">×</button>`;
    li.querySelector(".title").textContent = t.title;
    if (t.note) li.querySelector(".title").title = t.note;
    li.querySelector("input").onchange = (e) => update(state, { tasks: setDone(state.tasks, t.id, e.target.checked) });
    li.querySelector(".delete").onclick = () => update(state, { tasks: deleteTask(state.tasks, t.id) });
    list.appendChild(li);
  }
  document.getElementById("done-today").textContent = doneToday(state.tasks);
  const open = openCount(state.tasks);
  document.getElementById("open-count").textContent = `${open} open`;
  const perCategory = openCountByCategory(state.tasks);
  for (const option of document.getElementById("category-filter").options) {
    if (option.value) option.textContent = `${option.value} (${perCategory[option.value]})`; // R14
  }

  const habitList = document.getElementById("habits");
  habitList.innerHTML = "";
  const today = todayISO();
  for (const h of state.habits) {
    const row = document.createElement("li");
    row.className = "habit";
    row.innerHTML = `<span class="name"></span><span class="days"></span><span class="streak"></span>`;
    row.querySelector(".name").textContent = h.name;
    row.querySelector(".streak").textContent = streakLabel(streak(h));
    for (let i = 6; i >= 0; i--) {
      const day = addDays(today, -i);
      const box = document.createElement("input");
      box.type = "checkbox";
      box.title = day;
      box.checked = h.days.includes(day);
      box.disabled = box.checked;
      box.onchange = () => {
        const wasAllDone = allDoneToday(state.habits, today);
        update(state, { habits: markHabit(state.habits, h.id, day) });
        if (!wasAllDone && allDoneToday(state.habits, today)) showReward(state, today); // R15: only on the last tick
      };
      row.querySelector(".days").appendChild(box);
    }
    habitList.appendChild(row);
  }
  const play = document.getElementById("play-habit-hop");
  play.hidden = !allDoneToday(state.habits, today); // R16
  play.href = habitHopURL(state.habits, today); // R17
}

// R15: the "All habits done" card over the board.
function showReward(state, today = todayISO()) {
  const days = allHabitsStreak(state.habits, today);
  document.getElementById("reward-streak").textContent = days;
  document.getElementById("reward-days").textContent = days === 1 ? "day" : "days";
  const chips = document.getElementById("reward-habits");
  chips.innerHTML = "";
  for (const h of state.habits) {
    const li = document.createElement("li");
    li.textContent = h.name;
    chips.appendChild(li);
  }
  document.getElementById("reward-play").href = habitHopURL(state.habits, today); // R17
  document.getElementById("reward").showModal();
}

function update(state, change) {
  Object.assign(state, change);
  save(state);
  rerender(state);
}

// Draws the board with whatever the search box, the category filter and the sort menu currently say.
function rerender(state) {
  render(
    state,
    document.getElementById("search").value,
    document.getElementById("category-filter").value,
    document.getElementById("sort-by").value
  );
}

function start() {
  const state = load();
  const form = document.getElementById("add-form");
  const select = form.elements.category;
  for (const c of CATEGORIES) select.add(new Option(c, c));
  select.value = DEFAULT_CATEGORY;
  form.elements.due.value = todayISO();
  form.onsubmit = (e) => {
    e.preventDefault();
    const f = form.elements;
    const filter = document.getElementById("category-filter");
    if (filter.value && filter.value !== f.category.value) filter.value = ""; // show the new task, not hide it
    update(state, { tasks: addTask(state.tasks, { title: f.title.value, due: f.due.value, category: f.category.value }) });
    f.title.value = "";
  };
  const filter = document.getElementById("category-filter");
  for (const c of CATEGORIES) filter.add(new Option(c, c));
  filter.onchange = () => rerender(state);
  document.getElementById("sort-by").onchange = () => rerender(state);
  document.getElementById("search").oninput = () => rerender(state);
  const importFile = document.getElementById("import-file");
  importFile.onchange = async () => {
    const file = importFile.files[0];
    if (!file) return;
    const result = importTasks(state.tasks, await file.text());
    importFile.value = ""; // lets the same file be picked again
    filter.value = "";
    document.getElementById("search").value = "";
    update(state, { tasks: result.tasks });
    const msg = document.getElementById("import-result");
    msg.textContent = `Imported ${result.added} task${result.added === 1 ? "" : "s"} from ${file.name}` +
      (result.skipped.length ? `, skipped ${result.skipped.length}: ` +
        result.skipped.map((s) => `line ${s.line}${s.title ? ` "${s.title}"` : ""} (${s.reason})`).join("; ") : ".");
  };
  document.getElementById("export-csv").onclick = () => {
    const url = URL.createObjectURL(new Blob([toCSV(state.tasks)], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `my-board-${todayISO()}.csv`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 0); // after the download has started
  };
  rerender(state);
}

if (typeof document !== "undefined" && document.getElementById("board")) start();
