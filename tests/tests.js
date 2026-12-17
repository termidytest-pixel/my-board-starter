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

// The board's four habits, each ticked on the given days: habitsTicked({ Water: ["2026-12-10"] }).
function habitsTicked(days) {
  return ["Water", "Walk", "Read", "Sleep"].map((name) => ({ id: "h-" + name.toLowerCase(), name, days: days[name] || [] }));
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
  ["R8", "A task finished today and then deleted is not counted in \"Done today\"", () => {
    let tasks = setDone(three(), "t-0001", true, TODAY);
    tasks = setDone(tasks, "t-0003", true, TODAY);
    tasks = deleteTask(tasks, "t-0001");
    equal(doneToday(tasks, TODAY), 1, "done today after deleting one");
  }],
  ["R9", "Tasks can be exported to CSV with a header row", () => {
    const toCSV = need("toCSV");
    const lines = toCSV(three()).trim().split("\n");
    equal(lines.length, 4, "lines (header + 3 tasks)");
    if (!lines[0].includes("title") || !lines[0].includes("due")) throw new Error(`header has no title or due: ${lines[0]}`);
  }],
  ["R9", "An exported CSV imports back as the same tasks, commas and quotes included", () => {
    let tasks = addTask([], { title: "Call the landlord, again", due: "2027-01-21", category: "Home", note: 'say "hi"' });
    tasks = addTask(tasks, { title: "Old task", due: "2027-01-22", category: "Work" });
    tasks = deleteTask(tasks, "t-0002");
    const { tasks: back, added } = need("importTasks")([], need("toCSV")(tasks));
    equal(added, 1, "imported (deleted task left out)");
    equal(back.map((t) => [t.title, t.due, t.category, t.note]), [["Call the landlord, again", "2027-01-21", "Home", 'say "hi"']], "tasks");
  }],
  ["R10", "Tasks and habits survive a page reload", () => {
    const storage = memoryStorage();
    save({ tasks: three(), habits: [{ id: "h-read", name: "Read", days: [TODAY] }] }, storage);
    const again = load(storage);
    equal([again.tasks.length, again.habits[0].days], [3, [TODAY]], "after reload");
  }],
  ["R11", "Importing a CSV adds its tasks with their due date, category and note", () => {
    const importTasks = need("importTasks");
    const csv = 'title,due,category,note\nWater the plants,2027-01-13,Home,\n"Call the landlord, again",2027-01-21,home,"say ""hi"""\n';
    const { tasks, added } = importTasks([], csv);
    equal(added, 2, "added");
    equal(tasks.map((t) => [t.title, t.due, t.category, t.note, t.status]),
      [["Water the plants", "2027-01-13", "Home", "", "todo"], ["Call the landlord, again", "2027-01-21", "Home", 'say "hi"', "todo"]], "tasks");
  }],
  ["R11", "Import skips duplicates and invalid rows, and says why", () => {
    const importTasks = need("importTasks");
    const board = addTask([], { title: "Renew the domain", due: "2027-01-25", category: "Home" });
    const csv = [
      "title,due,category,note",
      "Renew the domain,2027-01-25,Home,",      // already on the board
      "Pay the bill,2027-01-04,Home,",
      "Pay the bill,2027-01-04,Home,",          // twice in the file
      "Pay the bill,2027-01-14,Home,",          // same title, other date: kept
      ",2027-01-10,Work,",                      // no title
      "Sort photos,12/01/2027,Home,",           // not YYYY-MM-DD
      "Hack,2027-01-10,<img src=x>,",           // unknown category
    ].join("\n");
    const { tasks, added, skipped } = importTasks(board, csv);
    equal([added, tasks.length], [2, 3], "added and total");
    equal(skipped.map((s) => s.line), [2, 4, 6, 7, 8], "skipped lines");
  }],
  ["R12", "Health is a category, and a new task with no category picked is in Health", () => {
    const [t] = addTask([], { title: "Book the dentist", due: "2026-12-15" });
    equal(t.category, "Health", "category of a new task");
    const { tasks } = need("importTasks")([], "title,due,category,note\nGo for a run,2026-12-11,health,\n");
    equal(tasks.map((x) => x.category), ["Health"], "imported Health task");
  }],
  ["R13", "The open count leaves out done and deleted tasks", () => {
    const openCount = need("openCount");
    equal(openCount(three()), 3, "open with nothing done");
    let tasks = setDone(three(), "t-0001", true, TODAY);
    tasks = deleteTask(tasks, "t-0002");
    equal(openCount(tasks), 1, "open after one done and one deleted");
  }],
  ["R15", "All habits are done today when all four are ticked today", () => {
    const allDoneToday = need("allDoneToday");
    const habits = habitsTicked({ Water: [TODAY], Walk: [TODAY], Read: [TODAY], Sleep: [TODAY] });
    equal(allDoneToday(habits, TODAY), true, "all done today");
  }],
  ["R15", "All habits are not done today when one is not ticked, or none are", () => {
    const allDoneToday = need("allDoneToday");
    const threeOfFour = habitsTicked({ Water: [TODAY], Walk: [TODAY], Read: [TODAY] });
    equal([allDoneToday(threeOfFour, TODAY), allDoneToday(habitsTicked({}), TODAY)], [false, false], "all done today");
  }],
  ["R15", "All four habits ticked on each of the last three days is an all-habits streak of 3", () => {
    const allHabitsStreak = need("allHabitsStreak");
    const days = ["2026-12-08", "2026-12-09", TODAY];
    const habits = habitsTicked({ Water: days, Walk: days, Read: days, Sleep: days });
    equal(allHabitsStreak(habits, TODAY), 3, "all-habits streak");
  }],
  ["R15", "A day on which one habit was not ticked ends the all-habits streak", () => {
    const allHabitsStreak = need("allHabitsStreak");
    const days = ["2026-12-07", "2026-12-08", "2026-12-09", TODAY];
    const habits = habitsTicked({ Water: days, Walk: days, Read: ["2026-12-07", "2026-12-09", TODAY], Sleep: days });
    equal(allHabitsStreak(habits, TODAY), 2, "all-habits streak with Read missed on 2026-12-08");
  }],
  ["R16", "All habits ticked yesterday but not today is not all done today (no Play button)", () => {
    const allDoneToday = need("allDoneToday");
    const yesterday = ["2026-12-09"];
    const habits = habitsTicked({ Water: yesterday, Walk: yesterday, Read: yesterday, Sleep: yesterday });
    equal(allDoneToday(habits, TODAY), false, "all done today");
  }],
  ["R17", "Play opens Habit Hop with the four habits ticked today", () => {
    const habitHopURL = need("habitHopURL");
    const habits = habitsTicked({ Water: [TODAY], Walk: [TODAY], Read: [TODAY], Sleep: [TODAY] });
    equal(habitHopURL(habits, TODAY), "games/habit-hop/index.html?habits=Water,Walk,Read,Sleep", "address");
  }],
  ["R17", "The Habit Hop address lists only the habits ticked today, names URL-encoded", () => {
    const habitHopURL = need("habitHopURL");
    const habits = [...habitsTicked({ Water: [TODAY], Walk: ["2026-12-09"] }),
      { id: "h-stretch", name: "Stretch & breathe", days: [TODAY] }];
    equal(habitHopURL(habits, TODAY), "games/habit-hop/index.html?habits=Water,Stretch%20%26%20breathe", "address");
  }],
  ["R18", "A habit streak reads \"1 day\" for one day and \"days\" for any other number", () => {
    const streakLabel = need("streakLabel");
    equal([streakLabel(0), streakLabel(1), streakLabel(2), streakLabel(12)], ["0 days", "1 day", "2 days", "12 days"], "labels");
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
