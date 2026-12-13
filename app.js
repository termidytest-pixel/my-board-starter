// My Board: tasks and daily habits. Plain JavaScript, no server; data lives in this browser (localStorage).

const TASKS_KEY = "myboard.tasks";
const HABITS_KEY = "myboard.habits";
const CATEGORIES = ["Work", "Learning", "Home"];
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
  const task = {
    id: nextTaskId(tasks),
    title: (title || "").trim(),
    due: due || todayISO(),
    category: category || CATEGORIES[0],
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

function sortTasks(tasks) {
  return [...tasks].sort((a, b) => formatDue(a.due).localeCompare(formatDue(b.due)));
}

function searchTasks(tasks, query) {
  if (!query) return tasks;
  return tasks.filter((t) => t.title.includes(query));
}

function doneToday(tasks, today = todayISO()) {
  return tasks.filter((t) => t.status === "done" && t.done_at === today).length;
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

function render(state, query) {
  const list = document.getElementById("tasks");
  list.innerHTML = "";
  const visible = searchTasks(sortTasks(state.tasks.filter((t) => !t.deleted)), query);
  for (const t of visible) {
    const li = document.createElement("li");
    li.className = "task" + (t.status === "done" ? " done" : "");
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

  const habitList = document.getElementById("habits");
  habitList.innerHTML = "";
  const today = todayISO();
  for (const h of state.habits) {
    const row = document.createElement("li");
    row.className = "habit";
    row.innerHTML = `<span class="name">${h.name}</span><span class="days"></span><span class="streak">${streak(h)} days</span>`;
    for (let i = 6; i >= 0; i--) {
      const day = addDays(today, -i);
      const box = document.createElement("input");
      box.type = "checkbox";
      box.title = day;
      box.checked = h.days.includes(day);
      box.disabled = box.checked;
      box.onchange = () => update(state, { habits: markHabit(state.habits, h.id, day) });
      row.querySelector(".days").appendChild(box);
    }
    habitList.appendChild(row);
  }
}

function update(state, change) {
  Object.assign(state, change);
  save(state);
  render(state, document.getElementById("search").value);
}

function start() {
  const state = load();
  const form = document.getElementById("add-form");
  const select = form.elements.category;
  for (const c of CATEGORIES) select.add(new Option(c, c));
  form.elements.due.value = todayISO();
  form.onsubmit = (e) => {
    e.preventDefault();
    const f = form.elements;
    update(state, { tasks: addTask(state.tasks, { title: f.title.value, due: f.due.value, category: f.category.value }) });
    f.title.value = "";
  };
  document.getElementById("search").oninput = (e) => render(state, e.target.value);
  render(state, "");
}

if (typeof document !== "undefined" && document.getElementById("board")) start();
