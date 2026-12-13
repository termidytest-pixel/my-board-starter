// The checks of My Board: one or more rows per requirement in docs/requirements.md.
// Open tests/tests.html in a browser: a green row passes, a red row fails or is not built yet.

const TODAY = "2026-12-10";

function memoryStorage() {
  const data = {};
  return { getItem: (k) => (k in data ? data[k] : null), setItem: (k, v) => (data[k] = String(v)) };
}

function need(name) {
  if (typeof globalThis[name] !== "function") throw new Error(`${name}() is not built yet`);
  return globalThis[name];
}

function equal(actual, expected, what) {
  const a = JSON.stringify(actual), e = JSON.stringify(expected);
  if (a !== e) throw new Error(`${what}: expected ${e}, got ${a}`);
}

function three() {
  let tasks = [];
  tasks = addTask(tasks, { title: "Back up the laptop", due: "2026-12-10", category: "Home" });
  tasks = addTask(tasks, { title: "Prepare the sprint demo", due: "2026-12-09", category: "Work" });
  tasks = addTask(tasks, { title: "Read the git chapter", due: "2026-12-12", category: "Learning" });
  return tasks;
}

const CHECKS = [
  ["R1", "A task with an empty title is not saved", () => {
    equal(addTask([], { title: "   ", due: TODAY }).length, 0, "tasks after adding an empty title");
  }],
  ["R2", "A new task has a title, a due date, a category, a status and a note", () => {
    const [t] = addTask([], { title: "Renew the domain", due: "2026-12-20", category: "Home", note: "yearly" });
    equal([t.title, t.due, t.category, t.status, t.note], ["Renew the domain", "2026-12-20", "Home", "todo", "yearly"], "the task");
  }],
  ["R3", "Tasks are sorted by due date, earliest first", () => {
    let tasks = addTask([], { title: "Later", due: "2026-12-10" });
    tasks = addTask(tasks, { title: "Sooner", due: "2026-12-09" });
    equal(sortTasks(tasks).map((t) => t.title), ["Sooner", "Later"], "order");
  }],
  ["R4", "A task due before today and not done is overdue; one due today is not", () => {
    const isOverdue = need("isOverdue");
    const [dueToday, dueYesterday] = three();
    equal([isOverdue(dueYesterday, TODAY), isOverdue(dueToday, TODAY)], [true, false], "overdue");
  }],
  ["R4", "A done task is never overdue", () => {
    const isOverdue = need("isOverdue");
    const [t] = setDone(addTask([], { title: "Old", due: "2026-12-01" }), "t-0001", true, TODAY);
    equal(isOverdue(t, TODAY), false, "overdue");
  }],
  ["R5", "Search finds a task by its title", () => {
    equal(searchTasks(three(), "Read the git").map((t) => t.title), ["Read the git chapter"], "found");
  }],
  ["R6", "A habit marked three days in a row has a streak of 3", () => {
    let habits = [{ id: "h-water", name: "Water", days: [] }];
    for (const d of ["2026-12-08", "2026-12-09", "2026-12-10"]) habits = markHabit(habits, "h-water", d);
    equal(streak(habits[0], TODAY), 3, "streak");
  }],
  ["R7", "Tasks can be filtered by category", () => {
    const filterByCategory = need("filterByCategory");
    equal(filterByCategory(three(), "Work").map((t) => t.title), ["Prepare the sprint demo"], "Work tasks");
  }],
  ["R8", "\"Done today\" counts the tasks finished today", () => {
    let tasks = setDone(three(), "t-0001", true, TODAY);
    tasks = setDone(tasks, "t-0002", true, "2026-12-09");
    equal(doneToday(tasks, TODAY), 1, "done today");
  }],
  ["R9", "Tasks can be exported to CSV with a header row", () => {
    const toCSV = need("toCSV");
    const lines = toCSV(three()).trim().split("\n");
    equal(lines.length, 4, "lines (header + 3 tasks)");
    if (!lines[0].includes("title") || !lines[0].includes("due")) throw new Error(`header has no title or due: ${lines[0]}`);
  }],
  ["R10", "Tasks and habits survive a page reload", () => {
    const storage = memoryStorage();
    save({ tasks: three(), habits: [{ id: "h-read", name: "Read", days: [TODAY] }] }, storage);
    const again = load(storage);
    equal([again.tasks.length, again.habits[0].days], [3, [TODAY]], "after reload");
  }],
];

function runChecks() {
  return CHECKS.map(([req, name, fn]) => {
    try { fn(); return { req, name, ok: true }; }
    catch (e) { return { req, name, ok: false, why: e.message }; }
  });
}

if (typeof document !== "undefined" && document.getElementById("results")) {
  const results = runChecks();
  const passed = results.filter((r) => r.ok).length;
  document.getElementById("total").textContent = `${passed} of ${results.length} checks pass`;
  const list = document.getElementById("results");
  for (const r of results) {
    const li = document.createElement("li");
    li.className = r.ok ? "pass" : "fail";
    li.innerHTML = `<span class="req"></span><span class="name"></span><span class="why"></span>`;
    li.querySelector(".req").textContent = r.req;
    li.querySelector(".name").textContent = r.name;
    li.querySelector(".why").textContent = r.ok ? "pass" : r.why;
    list.appendChild(li);
  }
}
