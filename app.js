(() => {
  "use strict";
  const STORE = "stillpoint-data-v1";
  const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const todayKey = () => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  };
  const uid = () => Math.random().toString(36).slice(2, 9);
  const freshData = () => ({
    profile: { name: "Antonios", fatigueCap: 3, crunch: false, hidePrivate: false, quietCue: "Bed is for sleep; charge phone away from reach.", decompression: "Desk, bed, earbuds, tea + music" },
    schedule: [
      { day: "Monday", start: "06:30", end: "17:30", title: "Institute", type: "Institute", energy: "low", done: false },
      { day: "Monday", start: "18:00", end: "18:30", title: "Tea + music decompression", type: "Reset", energy: "low", done: false },
      { day: "Monday", start: "19:00", end: "20:00", title: "Mechanics — problem set", type: "Study", energy: "high", tier: 1, done: false },
      { day: "Tuesday", start: "06:30", end: "17:30", title: "Institute", type: "Institute", energy: "low", done: false },
      { day: "Tuesday", start: "18:00", end: "18:30", title: "Tea + music decompression", type: "Reset", energy: "low", done: false },
      { day: "Tuesday", start: "19:00", end: "20:00", title: "Push — gym session", type: "Workout", energy: "high", done: false },
      { day: "Wednesday", start: "06:30", end: "17:30", title: "Institute", type: "Institute", energy: "low", done: false },
      { day: "Wednesday", start: "19:00", end: "19:45", title: "English — listening + speaking", type: "Language", energy: "low", done: false },
      { day: "Thursday", start: "06:30", end: "17:30", title: "Institute", type: "Institute", energy: "low", done: false },
      { day: "Thursday", start: "18:45", end: "19:45", title: "Pull — gym session", type: "Workout", energy: "high", done: false },
      { day: "Friday", start: "All day", end: "", title: "Church / full rest", type: "Off", energy: "low", done: false },
      { day: "Saturday", start: "06:30", end: "17:30", title: "Institute", type: "Institute", energy: "low", done: false },
      { day: "Saturday", start: "18:30", end: "19:30", title: "Legs — gym session", type: "Workout", energy: "high", done: false },
      { day: "Sunday", start: "09:00", end: "10:30", title: "Deep work — Engineering Drawing", type: "Study", energy: "high", tier: 1, done: false },
      { day: "Sunday", start: "11:00", end: "11:30", title: "Marketing learning", type: "Career", energy: "medium", done: false },
      { day: "Sunday", start: "16:00", end: "16:45", title: "Italian — reading + vocab", type: "Language", energy: "medium", done: false }
    ],
    subjects: [
      { name: "Mechanics", tier: 1, minutes: 60 }, { name: "Engineering Drawing", tier: 1, minutes: 60 },
      { name: "Technology", tier: 1, minutes: 45 }, { name: "Electricity", tier: 1, minutes: 45 },
      { name: "History", tier: 2, minutes: 40 }, { name: "Italian Literature & Poetry", tier: 2, minutes: 40 },
      { name: "PE / Sports", tier: 3, minutes: 25 }, { name: "Arabic", tier: 3, minutes: 25 }, { name: "English", tier: 3, minutes: 30 }
    ],
    routines: [
      { id: "push", name: "Push", days: ["Tuesday"], exercises: [{ name: "Bench press", sets: 3, reps: "6-8", weight: 40 }, { name: "Overhead press", sets: 3, reps: "8-10", weight: 20 }, { name: "Lateral raise", sets: 3, reps: "12-15", weight: 6 }] },
      { id: "pull", name: "Pull", days: ["Thursday"], exercises: [{ name: "Lat pulldown", sets: 3, reps: "8-10", weight: 35 }, { name: "Seated row", sets: 3, reps: "8-12", weight: 30 }, { name: "Dumbbell curl", sets: 3, reps: "10-12", weight: 8 }] },
      { id: "legs", name: "Legs", days: ["Saturday"], exercises: [{ name: "Goblet squat", sets: 3, reps: "8-10", weight: 16 }, { name: "Romanian deadlift", sets: 3, reps: "8-10", weight: 30 }, { name: "Calf raise", sets: 3, reps: "12-15", weight: 20 }] },
      { id: "upper", name: "Upper / flexible", days: ["Sunday"], exercises: [{ name: "Incline dumbbell press", sets: 3, reps: "8-10", weight: 12 }, { name: "Cable row", sets: 3, reps: "8-12", weight: 30 }] }
    ],
    sessions: [],
    nutrition: { calories: 2800, protein: 130, water: 8, meals: [{ name: "Breakfast", calories: 650, protein: 30 }, { name: "Lunch", calories: 800, protein: 40 }, { name: "Snack / shake", calories: 450, protein: 25 }, { name: "Dinner", calories: 750, protein: 35 }], checkins: {} },
    projects: [
      { name: "Smart Farm", notes: "Sensor-led irrigation prototype", steps: [{ text: "Sketch sensor and pump circuit", done: false }, { text: "Test soil-moisture sensor", done: false }, { text: "Build a small proof of concept", done: false }] },
      { name: "Bucket elevator", notes: "Workshop build", steps: [{ text: "Measure bucket spacing", done: false }, { text: "Model belt path in CAD", done: false }] },
      { name: "CNC / CAD practice", notes: "Small repeatable workshop sessions", steps: [{ text: "Choose one part to model", done: false }, { text: "Export and inspect toolpath", done: false }] }
    ],
    languages: [
      { name: "English", mode: "BPO fluency + exam prep", tasks: ["Listen and shadow 10 min", "Review 5 active vocabulary cards", "Speak for 3 minutes from a prompt", "Read one short article"] },
      { name: "Italian", mode: "Study + everyday fluency", tasks: ["Listen and shadow 10 min", "Review 5 active vocabulary cards", "Speak for 3 minutes from a prompt", "Read a paragraph / poetry"] }
    ],
    habits: { triggers: ["Boredom", "Stress", "Fatigue", "Late-night in bed"], replacements: [{ trigger: "Boredom", action: "Stand up, get water, and start a 2-minute task" }, { trigger: "Stress", action: "Take 6 slow breaths; write the next tiny step" }, { trigger: "Fatigue", action: "Put phone away and prepare for sleep" }, { trigger: "Late-night in bed", action: "Leave phone charging across the room" }], cleanSince: todayKey(), resets: [], intention: "If I notice an urge, then I pause for 90 seconds and choose a replacement.", starter: "Open the notebook and solve one line.", friction: "Phone charges outside the bed area.", completion: {}, wins: [], parking: [], srs: [{ q: "What is the first step when stuck?", a: "Make the task smaller: a two-minute starter." }, { q: "Where does your phone charge at night?", a: "Across the room, away from the bed." }] },
    focusMinutes: 25,
    currentPage: "today",
    dateMarks: {},
    scheduleLog: {}
  });
  let data;
  try { data = Object.assign(freshData(), JSON.parse(localStorage.getItem(STORE) || "{}")); }
  catch { data = freshData(); }
  function save() { localStorage.setItem(STORE, JSON.stringify(data)); }
  function escapeHtml(value) { return String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
  const content = document.querySelector("#content");
  const editor = document.querySelector("#editor");
  const editorBody = document.querySelector("#editor-body");
  const asNum = value => Math.max(0, Number(value) || 0);
  const todayDay = weekdays[new Date().getDay()];
  const dateText = new Intl.DateTimeFormat(undefined, { weekday: "long", month: "long", day: "numeric" }).format(new Date());
  document.querySelector("#date-label").textContent = dateText;
  const currentTasks = () => {
    const tasks = data.schedule.filter(item => item.day === todayDay);
    tasks.forEach(task => {
      if (task.lastStatusDate !== todayKey()) { task.done = false; task.skipped = false; }
    });
    return tasks;
  };
  function recordScheduleProgress() {
    const tasks = currentTasks();
    data.scheduleLog[todayKey()] = { completed: tasks.filter(task => task.done).length, total: tasks.length };
  }
  const scheduledTraining = () => data.routines.reduce((n, routine) => n + (routine.days.includes(todayDay) ? 1 : 0), 0);
  function setDone(key, value) {
    data.habits.completion[todayKey()] = data.habits.completion[todayKey()] || {};
    data.habits.completion[todayKey()][key] = value;
    save();
  }
  function button(label, action, cls = "button", attrs = "") { return `<button class="${cls}" data-action="${action}" ${attrs}>${label}</button>`; }
  function head(title, sub, actions = "") { return `<div class="page-head"><div><div class="eyebrow">YOUR SPACE / ${escapeHtml(title)}</div><h1>${escapeHtml(title)}</h1><p>${sub}</p></div><div class="page-head-actions">${actions}</div></div>`; }
  function cardHead(title, action = "", label = "Edit") { return `<div class="card-head"><h2>${title}</h2>${action ? `<button class="text-button" data-action="${action}">${label}</button>` : ""}</div>`; }
  function percent(value, max) { return Math.min(100, max ? Math.round(value / max * 100) : 0); }
  function render() {
    document.body.classList.toggle("privacy-blur", data.profile.hidePrivate);
    document.querySelectorAll(".nav-item,.mobile-nav button").forEach(button => button.classList.toggle("active", button.dataset.page === data.currentPage));
    const renderers = { today: renderToday, schedule: renderSchedule, workouts: renderWorkouts, projects: renderProjects, nutrition: renderNutrition, languages: renderLanguages, habits: renderHabits, tools: renderTools, settings: renderSettings };
    content.innerHTML = (renderers[data.currentPage] || renderToday)();
    if (timerInterval && data.currentPage === "tools") {
      updateTimer();
      const label = document.querySelector("#timer-label");
      if (label) label.textContent = "Timer in progress";
    }
  }
  function renderToday() {
    const tasks = currentTasks().slice().sort((a, b) => a.start.localeCompare(b.start));
    const done = tasks.filter(task => task.done).length;
    const kcal = Number(data.nutrition.checkins[todayKey()]?.calories || 0);
    const protein = Number(data.nutrition.checkins[todayKey()]?.protein || 0);
    const completedDays = Object.values(data.habits.completion).filter(day => Object.values(day).some(Boolean)).length;
    const bounce = data.habits.resets.length ? Math.max(0, Math.round((completedDays / (completedDays + data.habits.resets.length)) * 100)) : (completedDays ? 100 : 0);
    const timeline = tasks.length ? tasks.map(task => `<div class="block"><div class="block-time">${escapeHtml(task.start)}</div><div class="block-rail"></div><div class="block-info"><strong>${escapeHtml(task.title)}</strong><span>${escapeHtml(task.end ? `${task.start}–${task.end} · ` : "")}${escapeHtml(task.type)}${task.energy ? ` · ${escapeHtml(task.energy)} energy` : ""}</span></div></div>`).join("") : `<div class="empty">A blank day can be a useful choice.</div>`;
    const rows = tasks.map(task => `<div class="task-row ${task.done ? "done" : ""} ${task.skipped ? "skipped" : ""}"><button class="check ${task.done ? "checked" : ""}" data-action="toggle-task" data-index="${data.schedule.indexOf(task)}" aria-label="Complete task">${task.done ? "✓" : ""}</button><div class="task-main"><div class="task-title">${escapeHtml(task.title)}</div><div class="task-meta">${task.skipped ? "Skipped for today · " : ""}${escapeHtml(task.start)} ${task.end ? `– ${task.end}` : ""} · ${escapeHtml(task.type)}</div></div><span class="tag ${task.skipped ? "" : task.energy === "high" ? "high" : task.energy === "low" ? "low" : ""}">${task.skipped ? "skipped" : escapeHtml(task.energy || "flex")}</span><button class="text-button" data-action="skip-task" data-index="${data.schedule.indexOf(task)}">${task.skipped ? "Skipped" : "Skip"}</button><button class="dots-btn" data-action="edit-schedule" data-index="${data.schedule.indexOf(task)}" aria-label="Edit task">···</button></div>`).join("");
    const starred = data.habits.wins.slice(-1)[0];
    return `${head(`Good ${new Date().getHours() < 12 ? "morning" : "day"}, ${data.profile.name}`, "One calm next step is enough. Your plan stays flexible.", `${button("Low-battery day", "low-battery", "button subtle")} ${button("+ Add task", "add-schedule", "button primary")}`)}
      <div class="hero-card"><div class="hero-row"><div><div class="eyebrow">TODAY, ${todayDay.toUpperCase()}</div><h1>${done ? "You’re moving at your pace." : "Make room for what matters."}</h1><p>${todayDay === "Friday" ? "A default day for church and rest. Change this any time in your schedule." : "Your plan is a guide, not a verdict. Start small and keep your energy in mind."}</p></div><div><div class="metric">${done}/${tasks.length || 0}</div><div class="metric-label">planned blocks complete</div></div></div></div>
      <div class="grid cols-4 section-gap">
        <div class="card stat-card"><div class="stat-top"><span class="eyebrow">STUDY</span><span class="stat-icon">◷</span></div><div class="stat-number">${done}/${tasks.length}</div><div class="stat-note">today's blocks complete</div><div class="progress"><i style="width:${percent(done, tasks.length)}%"></i></div></div>
        <div class="card stat-card"><div class="stat-top"><span class="eyebrow">PROTEIN</span><span class="stat-icon">◌</span></div><div class="stat-number">${protein}<small style="font:500 11px 'DM Sans';color:var(--muted)"> / ${data.nutrition.protein}g</small></div><div class="stat-note">${kcal} kcal checked in today</div><div class="progress amber"><i style="width:${percent(protein, data.nutrition.protein)}%"></i></div></div>
        <div class="card stat-card"><div class="stat-top"><span class="eyebrow">TRAINING</span><span class="stat-icon">⌁</span></div><div class="stat-number">${scheduledTraining() ? "On plan" : "Flexible"}</div><div class="stat-note">${scheduledTraining() ? "A session is scheduled today" : "Move a routine to fit your week"}</div></div>
        <div class="card stat-card"><div class="stat-top"><span class="eyebrow">BOUNCE-BACK</span><span class="stat-icon">↗</span></div><div class="stat-number">${bounce}%</div><div class="stat-note">gentle return-to-routine score</div></div>
      </div>
      <div class="today-layout"><div class="card">${cardHead("Today's small steps", "add-schedule", "+ Add")}<div class="list">${rows || `<div class="empty">Nothing scheduled. Add one small step, or keep the space open.</div>`}</div><div class="quick-actions"><button class="quick" data-action="starter"><strong>2-minute starter</strong>${escapeHtml(data.habits.starter)}</button><button class="quick" data-action="micro-win"><strong>Capture a micro-win</strong>${starred ? escapeHtml(starred.text) : "Notice what you did"}</button><button class="quick" data-action="skip-day"><strong>Skip / reset</strong>Make space without guilt</button></div></div>
      <div class="grid"><div class="card">${cardHead("A little structure", "schedule", "Open plan")}<div class="block-list">${timeline}</div></div><div class="card private">${cardHead("A quiet cue", "edit-profile", "Edit")}<div class="callout">${escapeHtml(data.profile.decompression)} after returning. ${escapeHtml(data.profile.quietCue)}</div></div></div></div>`;
  }
  function renderSchedule() {
    const todayIdx = new Date().getDay();
    const strips = weekdays.map((day, i) => `<div class="day-chip ${day === "Friday" ? "off" : ""} ${todayIdx === i ? "current" : ""}">${day.slice(0, 3)}<strong>${data.schedule.filter(item => item.day === day).length} blocks</strong></div>`).join("");
    const list = data.schedule.slice().sort((a, b) => weekdays.indexOf(a.day) - weekdays.indexOf(b.day) || a.start.localeCompare(b.start));
    const table = list.map(item => `<tr><td>${escapeHtml(item.day)}</td><td>${escapeHtml(item.start)}${item.end ? ` – ${item.end}` : ""}</td><td>${escapeHtml(item.title)}</td><td><span class="tag ${item.tier === 1 ? "high" : item.energy === "low" ? "low" : ""}">${escapeHtml(item.type)}${item.tier ? ` · T${item.tier}` : ""}</span></td><td>${escapeHtml(item.energy || "flex")}</td><td><button class="text-button" data-action="edit-schedule" data-index="${data.schedule.indexOf(item)}">Edit</button></td></tr>`).join("");
    const subjects = [1, 2, 3].map(tier => `<div class="card"><div class="card-head"><h2>Tier ${tier}${tier === 1 ? " · hardest" : tier === 2 ? " · medium" : " · lighter"}</h2><button class="text-button" data-action="add-subject" data-tier="${tier}">+ Add</button></div>${data.subjects.filter(s => Number(s.tier) === tier).map(s => `<div class="exercise-item"><div>${escapeHtml(s.name)}<small>${s.minutes} min / study block</small></div><button class="text-button" data-action="edit-subject" data-index="${data.subjects.indexOf(s)}">Edit</button></div>`).join("") || `<div class="empty">No subjects in this tier.</div>`}</div>`).join("");
    return `${head("Schedule", "Move blocks when life shifts. Friday starts as a church / rest day, but nothing is locked.", `${button("+ Add block", "add-schedule", "button primary")} ${button("Auto-rebalance", "rebalance", "button subtle")}`)}
      <div class="day-strip">${strips}</div><div class="card"><div class="card-head"><h2>Weekly blocks</h2><span class="tag">Fatigue cap: ${data.profile.fatigueCap} heavy blocks / day</span></div><div class="table-wrap"><table class="table"><thead><tr><th>Day</th><th>Time</th><th>Block</th><th>Type</th><th>Energy</th><th></th></tr></thead><tbody>${table}</tbody></table></div></div>
      <div class="grid cols-3 section-gap">${subjects}</div>`;
  }
  function sessionFor(exercise) {
    return data.sessions.slice().reverse().flatMap(session => session.exercises || []).find(item => item.name === exercise);
  }
  function renderWorkouts() {
    const cards = data.routines.map(routine => `<div class="card split-card ${routine.days.includes(todayDay) ? "selected" : ""}"><div class="card-head"><div><h2>${escapeHtml(routine.name)}</h2><div class="routine-days">${routine.days.length ? routine.days.map(day => day.slice(0, 3)).join(" · ") : "No day assigned"}</div></div><button class="text-button" data-action="edit-routine" data-id="${escapeHtml(routine.id)}">Edit</button></div>${routine.exercises.map(ex => { const last = sessionFor(ex.name); return `<div class="exercise-item"><div>${escapeHtml(ex.name)}<small>${ex.sets} × ${escapeHtml(ex.reps)} · ${ex.weight} kg${last ? ` · Last ${last.weight} kg × ${last.reps}` : ""}</small></div><div><button class="text-button" data-action="rest-timer" data-seconds="${asNum(ex.rest) || 90}">Rest ${asNum(ex.rest) || 90}s</button><button class="text-button" data-action="log-exercise" data-routine="${escapeHtml(routine.id)}" data-exercise="${escapeHtml(ex.name)}">Log</button></div></div>`; }).join("") || `<div class="empty">Add exercises to this routine.</div>`}<div class="quick-actions">${button("Start session", "start-session", "button small primary", `data-id="${escapeHtml(routine.id)}"`)}${button("↑", "move-routine", "button small subtle", `data-id="${escapeHtml(routine.id)}" data-delta="-1" aria-label="Move routine up"`)}${button("↓", "move-routine", "button small subtle", `data-id="${escapeHtml(routine.id)}" data-delta="1" aria-label="Move routine down"`)}${button("Duplicate", "duplicate-routine", "button small subtle", `data-id="${escapeHtml(routine.id)}"`)}${button("Delete", "delete-routine", "button small subtle", `data-id="${escapeHtml(routine.id)}"`)}</div></div>`).join("");
    const recent = data.sessions.slice(-5).reverse().map(session => `<tr><td>${escapeHtml(session.date)}</td><td>${escapeHtml(session.routine)}</td><td>${(session.exercises || []).length} exercises</td><td>${escapeHtml(session.note || "—")}</td></tr>`).join("");
    const trendExercise = [...new Set(data.sessions.flatMap(s => (s.exercises || []).map(ex => ex.name)))][0];
    const history = data.sessions.flatMap(s => (s.exercises || []).filter(ex => ex.name === trendExercise).map(ex => ({ date: s.date, weight: Number(ex.weight) || 0 }))).slice(-10);
    const trend = history.length ? `<svg class="trend" viewBox="0 0 360 90" preserveAspectRatio="none" role="img" aria-label="${escapeHtml(trendExercise)} weight trend">${(() => { const vals = history.map(h => h.weight), min = Math.min(...vals), max = Math.max(...vals); const pts = vals.map((v, i) => `${12 + i * (336 / Math.max(1, vals.length - 1))},${76 - (max === min ? 30 : (v - min) / (max - min) * 55)}`).join(" "); return `<polyline points="${pts}" fill="none" stroke="#8fb4a6" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>${pts.split(" ").map(p => { const [x,y] = p.split(","); return `<circle cx="${x}" cy="${y}" r="3" fill="#d2a879"/>`; }).join("")}`; })()}</svg><div class="muted" style="font-size:10px">${escapeHtml(trendExercise)} · kg · last ${history.length} logs</div>` : `<div class="empty">Log a session to see your weight trend.</div>`;
    return `${head("Training log", "Four flexible routines by default. Swap days whenever your week changes; Friday is not assigned.", `${button("+ New routine", "add-routine", "button primary")} ${button("Export workout CSV", "export-workouts-csv", "button subtle")} ${button("Export workout JSON", "export-workouts-json", "button subtle")}`)}
      <div class="grid cols-2">${cards || `<div class="card empty">Create your first split.</div>`}</div>
      <div class="grid cols-2 section-gap"><div class="card">${cardHead("Weight trend", "", "")}${trend}</div><div class="card">${cardHead("Recent sessions", "export-workouts-csv", "Export CSV")}<div class="table-wrap"><table class="table"><thead><tr><th>Date</th><th>Routine</th><th>Volume log</th><th>Note</th></tr></thead><tbody>${recent || `<tr><td colspan="4" class="empty">No sessions logged yet.</td></tr>`}</tbody></table></div></div></div>`;
  }
  function renderProjects() {
    const cards = data.projects.map((project, index) => `<div class="card"><div class="card-head"><div><h2>${escapeHtml(project.name)}</h2><span class="muted" style="font-size:10px">${escapeHtml(project.notes || "Practical project")}</span></div><button class="text-button" data-action="edit-project" data-index="${index}">Edit</button></div><div class="list">${project.steps.map((step, stepIndex) => `<div class="project-step"><input class="inline-check" type="checkbox" data-action="toggle-project-step" data-project="${index}" data-step="${stepIndex}" ${step.done ? "checked" : ""}><label>${escapeHtml(step.text)}</label><button class="dots-btn" data-action="edit-project-step" data-project="${index}" data-step="${stepIndex}">···</button></div>`).join("") || `<div class="empty">Add the next small step.</div>`}</div><div class="quick-actions">${button("+ Next step", "add-project-step", "button small subtle", `data-index="${index}"`)}</div></div>`).join("");
    return `${head("Workshop & projects", "Keep each build moving with one visible next step. Small practical sessions count.", button("+ New project", "add-project", "button primary"))}<div class="grid cols-3">${cards}</div>`;
  }
  function renderNutrition() {
    const check = data.nutrition.checkins[todayKey()] || { calories: 0, protein: 0, water: 0 };
    const meals = data.nutrition.meals.map((meal, index) => `<div class="meal-row"><input class="inline-check" type="checkbox" data-action="meal-check" data-index="${index}" ${check[`meal${index}`] ? "checked" : ""}><label>${escapeHtml(meal.name)}<span class="muted"> · ${meal.calories} kcal · ${meal.protein}g protein</span></label><button class="text-button" data-action="edit-meal" data-index="${index}">Edit</button></div>`).join("");
    const cups = Array.from({ length: Number(data.nutrition.water) }, (_, index) => `<button class="water-cup ${index < check.water ? "filled" : ""}" data-action="water" data-index="${index}" aria-label="Water cup ${index + 1}">⌄</button>`).join("");
    const kcalPct = percent(check.calories, data.nutrition.calories), proteinPct = percent(check.protein, data.nutrition.protein);
    return `${head("Nutrition, gently", "Bulking-lite targets are editable. A quick check-in is useful; perfect tracking is not required.", button("Edit targets", "edit-nutrition", "button primary"))}
      <div class="grid cols-2"><div class="card"><div class="card-head"><h2>Today's check-in</h2><span class="tag">Flexible targets</span></div><div class="grid cols-2"><div><div class="eyebrow">ENERGY</div><div class="metric">${check.calories}<small style="font:500 11px 'DM Sans';color:var(--muted)"> / ${data.nutrition.calories} kcal</small></div><div class="progress amber"><i style="width:${kcalPct}%"></i></div></div><div><div class="eyebrow">PROTEIN</div><div class="metric">${check.protein}<small style="font:500 11px 'DM Sans';color:var(--muted)"> / ${data.nutrition.protein}g</small></div><div class="progress"><i style="width:${proteinPct}%"></i></div></div></div><div class="quick-actions">${button("+ 250 kcal", "quick-calories", "button small subtle")} ${button("+ 20g protein", "quick-protein", "button small subtle")}</div></div><div class="card"><div class="card-head"><h2>Hydration</h2><span class="muted" style="font-size:10px">${check.water} / ${data.nutrition.water} cups</span></div><div class="water-cups">${cups}</div><p class="muted" style="font-size:10px;margin:0">A quiet reminder: water when you return, then with meals.</p></div></div>
      <div class="card section-gap"><div class="card-head"><h2>Meal anchors</h2><button class="text-button" data-action="add-meal">+ Add meal</button></div>${meals}</div>
      <div class="card section-gap"><div class="card-head"><h2>Manual check-in</h2><span class="muted" style="font-size:10px">Saved for today only</span></div><div class="grid cols-2"><div class="field"><label>Calories consumed</label><input id="calorie-input" type="number" min="0" value="${check.calories}"></div><div class="field"><label>Protein (g)</label><input id="protein-input" type="number" min="0" value="${check.protein}"></div></div>${button("Save check-in", "save-nutrition-checkin", "button primary")}</div>`;
  }
  function renderLanguages() {
    const done = data.habits.completion[todayKey()] || {};
    const cards = data.languages.map((language, index) => `<div class="card"><div class="card-head"><div><h2>${escapeHtml(language.name)}</h2><div class="muted" style="font-size:10px">${escapeHtml(language.mode)}</div></div><button class="text-button" data-action="edit-language" data-index="${index}">Edit queue</button></div>${language.tasks.map((task, i) => { const key = `language-${index}-${i}`; return `<div class="language-row"><input class="inline-check" type="checkbox" data-action="habit-check" data-key="${key}" ${done[key] ? "checked" : ""}><span style="flex:1">${escapeHtml(task)}</span><span class="tag">${i === 0 ? "audio" : i === 1 ? "SRS" : i === 2 ? "speaking" : "reading"}</span></div>`; }).join("")}<div class="quick-actions">${button("Start audio-first", "audio-mode", "button small subtle", `data-index="${index}"`)} ${button("Add practice", "add-language-task", "button small subtle", `data-index="${index}"`)}</div></div>`).join("");
    return `${head("Languages", "Small daily multimodal practice for both study and real-world fluency.", button("+ Language", "add-language", "button primary"))}<div class="grid cols-2">${cards}</div><div class="card section-gap"><div class="card-head"><h2>Lite SRS deck</h2><button class="text-button" data-action="add-srs">+ Add card</button></div><div class="grid cols-2">${data.habits.srs.map((card, i) => `<div class="card srs-card" data-action="reveal-srs" data-index="${i}"><strong class="question">${escapeHtml(card.q)}</strong><span class="answer">${escapeHtml(card.a)}</span><small class="muted" style="margin-top:9px">Tap to reveal</small></div>`).join("")}</div></div>`;
  }
  function renderHabits() {
    const h = data.habits;
    const resets = h.resets.slice(-4).reverse().map(item => `<div class="exercise-item"><div>${escapeHtml(item.date)}<small>${escapeHtml(item.note || "A gentle reset; back to the next choice.")}</small></div><span class="tag">bounce back</span></div>`).join("");
    const replacement = h.replacements.map((r, i) => `<div class="exercise-item"><div><strong>${escapeHtml(r.trigger)}</strong><small>If this shows up, then ${escapeHtml(r.action)}</small></div><button class="text-button" data-action="edit-replacement" data-index="${i}">Edit</button></div>`).join("");
    const days = Math.max(0, Math.floor((new Date(todayKey()) - new Date(h.cleanSince)) / 86400000));
    const cutoff = new Date(Date.now() - 13 * 86400000);
    const cutoffKey = `${cutoff.getFullYear()}-${String(cutoff.getMonth() + 1).padStart(2, "0")}-${String(cutoff.getDate()).padStart(2, "0")}`;
    const completionLogs = Object.entries(data.scheduleLog || {}).filter(([date]) => date >= cutoffKey).map(([, log]) => log);
    const loggedTotal = completionLogs.reduce((sum, log) => sum + Number(log.total || 0), 0);
    const loggedDone = completionLogs.reduce((sum, log) => sum + Number(log.completed || 0), 0);
    const rate = loggedTotal ? Math.round(loggedDone / loggedTotal * 100) : 0;
    const bounceBack = loggedTotal + h.resets.length ? Math.round((loggedDone + h.resets.length) / (loggedTotal + h.resets.length) * 100) : 0;
    return `${head("Habits & quiet reset", "Compassion over streaks. Notice the loop, make the next helpful choice.", `${button("Weekly reset", "weekly-reset", "button subtle")} ${button("Edit rules", "edit-habits", "button primary")}`)}
      <div class="grid cols-2"><div class="card private">${cardHead("التغيير للأحسن", "edit-habits", "Personal settings")}<div class="metric">${days}<small style="font:500 12px 'DM Sans';color:var(--muted)"> days since reset</small></div><p class="muted" style="font-size:11px;margin:4px 0 15px">A clean count, not a measure of your worth. Returning gently matters more than a streak.</p><div class="quick-actions">${button("90-second urge surf", "urge-timer", "button primary")} ${button("Log a reset, gently", "log-reset", "button subtle")}</div><div class="section-gap">${cardHead("If / then replacements", "", "")}${replacement}</div><div class="quick-actions">${button("Add replacement", "add-replacement", "button small subtle")} ${button("Show a trigger", "show-trigger", "button small subtle")} ${button("Edit trigger tags", "edit-triggers", "button small subtle")}</div></div>
      <div class="grid"><div class="card">${cardHead("Bounce-back, not streaks", "", "")}<div class="grid cols-2"><div><div class="metric">${rate}%</div><div class="metric-label">14-day completion rate</div></div><div><div class="metric">${bounceBack}%</div><div class="metric-label">gentle bounce-back score</div></div></div><div class="progress"><i style="width:${rate}%"></i></div><div class="callout section-gap">A missed day is information, not failure. Start again with one small action.</div></div><div class="card private">${cardHead("Recent resets", "", "")}${resets || `<div class="empty">No reset logs. This stays private on your device.</div>`}</div><div class="card">${cardHead("Today’s intention", "edit-habits", "Edit")}<div class="callout">${escapeHtml(h.intention)}</div><p class="muted" style="font-size:10px;margin:12px 0 0">2-minute starter: ${escapeHtml(h.starter)}</p></div></div></div>`;
  }
  function renderTools() {
    const mins = Number(data.focusMinutes) || 25;
    return `${head("Focus tools", "Lightweight tools for starting, recovering attention, and keeping distractions parked.", `${button("Edit focus cycle", "edit-focus", "button subtle")}`)}
      <div class="grid cols-2"><div class="card"><div class="card-head"><h2>Focus timer</h2><div class="tabs"><button class="tab active" data-action="timer-mode" data-minutes="${mins}">Focus ${mins}</button><button class="tab" data-action="timer-mode" data-minutes="50">Focus 50</button><button class="tab" data-action="timer-mode" data-minutes="10">Break 10</button></div></div><div id="focus-timer" class="focus-timer">${String(mins).padStart(2, "0")}:00</div><div class="timer-sub" id="timer-label">Ready when you are</div><div class="timer-controls">${button("Start", "timer-start", "button primary")} ${button("Reset", "timer-reset", "button subtle")}</div><div class="callout">Try a 2-minute starter first; you can stop after two minutes.</div></div>
      <div class="card"><div class="card-head"><h2>Distraction parking lot</h2><button class="text-button" data-action="add-parking">+ Park thought</button></div>${data.habits.parking.map((item, i) => `<div class="exercise-item"><span style="flex:1">${escapeHtml(item.text)}</span><button class="text-button" data-action="resolve-parking" data-index="${i}">Clear</button></div>`).join("") || `<div class="empty">Park a thought here so you can return to the task at hand.</div>`}</div></div>
      <div class="grid cols-2 section-gap"><div class="card"><div class="card-head"><h2>Micro-wins</h2><button class="text-button" data-action="micro-win">+ Capture</button></div>${data.habits.wins.slice(-5).reverse().map(win => `<div class="exercise-item"><div>${escapeHtml(win.text)}<small>${escapeHtml(win.date)}</small></div><span class="tag">noticed</span></div>`).join("") || `<div class="empty">A small start counts. Capture one when ready.</div>`}</div><div class="card"><div class="card-head"><h2>Audio-first commute / tea mode</h2><span class="tag">low-energy</span></div><p class="muted" style="font-size:11px">A low-friction menu for travel or decompression. No screen needed once you start audio.</p><div class="quick-actions">${button("English shadowing", "audio-prompt", "button small subtle", `data-prompt="Play a short English clip; repeat one sentence at a time."`)} ${button("Italian listening", "audio-prompt", "button small subtle", `data-prompt="Listen for gist, then shadow one phrase."`)} ${button("Tea + music reset", "audio-prompt", "button small subtle", `data-prompt="Settle in: tea, earbuds, music, and no demand to perform."`)}</div></div></div>`;
  }
  function renderSettings() {
    return `${head("Settings & data", "Your information stays in this browser unless you export it. Keep a backup when you want one.", `${button("Export all data", "export-json", "button primary")} ${button("Import backup", "import-json", "button subtle")}`)}
      <div class="grid cols-2"><div class="card">${cardHead("Daily defaults", "edit-profile", "Edit")}<div class="exercise-item"><div>Fatigue cap<small>Heavy blocks allowed per day</small></div><strong>${data.profile.fatigueCap}</strong></div><div class="exercise-item"><div>Friday<small>Church / rest default · editable in Schedule</small></div><span class="tag">not locked</span></div><div class="exercise-item"><div>Institute days<small>Sat, Mon, Tue, Wed, Thu · 06:30–17:30</small></div><span class="tag">editable</span></div><div class="exercise-item"><div>Privacy blur<small>Personal reset details are blurred on screen</small></div><button class="text-button" data-action="privacy-toggle">${data.profile.hidePrivate ? "On · unhide" : "Off · hide"}</button></div></div>
      <div class="card"><div class="card-head"><h2>Backup & restore</h2></div><p class="muted" style="font-size:11px">Export all editable data as JSON. Workout history can also be exported as CSV or JSON from Training. Imports replace the current data after validation.</p><div class="quick-actions">${button("Export full JSON", "export-json", "button primary")} ${button("Import JSON backup", "import-json", "button subtle")} ${button("Workout CSV", "export-workouts-csv", "button subtle")}</div><div class="status-note section-gap">Offline ready · LocalStorage · No account or network required</div></div></div>
      <div class="card section-gap"><div class="card-head"><h2>Exam / crunch mode</h2><span class="tag">${data.profile.crunch ? "ON" : "OFF"}</span></div><p class="muted" style="font-size:11px">Temporarily prioritizes Tier 1 subjects and practical prep in rebalancing. Your schedule and tiers remain editable.</p>${button(data.profile.crunch ? "Turn crunch mode off" : "Turn crunch mode on", "toggle-crunch", data.profile.crunch ? "button subtle" : "button primary")}</div>
      <div class="card section-gap"><div class="card-head"><h2>Install / run locally</h2></div><p class="muted" style="font-size:11px">Serve this folder from localhost (service workers do not run from file://). For example: <code>python -m http.server 8000</code>, then open <code>http://localhost:8000</code>. Use your browser’s Install app option. Files: index.html, styles.css, app.js, manifest.json, sw.js and icon.svg.</p></div>`;
  }
  let timerInterval = null, timerRemaining = 0, timerMode = 25 * 60, activeTimerLabel = "Focus";
  function showEditor(title, fields, onSave) {
    editorBody.innerHTML = `<h2>${escapeHtml(title)}</h2><p class="muted" style="font-size:11px;margin:0">Changes save on this device.</p><div class="field-grid">${fields.map(field => {
      const value = field.value ?? "";
      let control = field.type === "textarea" ? `<textarea name="${field.name}" ${field.required ? "required" : ""}>${escapeHtml(value)}</textarea>` :
        field.type === "select" ? `<select name="${field.name}">${field.options.map(option => `<option value="${escapeHtml(option.value)}" ${String(option.value) === String(value) ? "selected" : ""}>${escapeHtml(option.label)}</option>`).join("")}</select>` :
        `<input name="${field.name}" type="${field.type || "text"}" value="${escapeHtml(value)}" ${field.min !== undefined ? `min="${field.min}"` : ""} ${field.step ? `step="${field.step}"` : ""} ${field.required ? "required" : ""}>`;
      return `<div class="field ${field.full ? "full" : ""}"><label>${escapeHtml(field.label)}</label>${control}</div>`;
    }).join("")}</div>`;
    editor.returnValue = "";
    editor.showModal();
    const form = document.querySelector("#editor-form");
    form.onsubmit = event => {
      event.preventDefault();
      const result = Object.fromEntries(new FormData(form).entries());
      onSave(result);
      editor.close();
      save(); render();
    };
  }
  function toast(message, undo) {
    const node = document.createElement("div");
    node.className = "toast";
    node.textContent = message;
    if (undo) {
      const button = document.createElement("button"); button.textContent = "UNDO";
      button.onclick = () => { undo(); save(); render(); node.remove(); };
      node.appendChild(button);
    }
    document.querySelector("#toast-wrap").appendChild(node);
    setTimeout(() => node.remove(), 6000);
  }
  function scheduleFields(item = {}) {
    return [
      { name: "day", label: "Day", type: "select", value: item.day || todayDay, options: weekdays.map(day => ({ value: day, label: day })) },
      { name: "type", label: "Block type", type: "select", value: item.type || "Study", options: ["Institute", "Study", "Workout", "Language", "Career", "Reset", "Off", "Other"].map(x => ({ value: x, label: x })) },
      { name: "start", label: "Start time", value: item.start || "18:00", type: "text" },
      { name: "end", label: "End time", value: item.end || "19:00", type: "text" },
      { name: "title", label: "Block title", value: item.title || "", full: true, required: true },
      { name: "energy", label: "Energy fit", type: "select", value: item.energy || "medium", options: ["high", "medium", "low", "flex"].map(x => ({ value: x, label: x })) },
      { name: "tier", label: "Subject tier (optional)", type: "select", value: item.tier || "", options: [{ value: "", label: "None" }, { value: "1", label: "Tier 1 — hardest" }, { value: "2", label: "Tier 2 — medium" }, { value: "3", label: "Tier 3 — lighter" }] }
    ];
  }
  function confirmDelete(title, copy, action) {
    const dialog = document.querySelector("#confirm-dialog");
    document.querySelector("#confirm-title").textContent = title;
    document.querySelector("#confirm-copy").textContent = copy;
    const button = document.querySelector("#confirm-action");
    button.onclick = event => { event.preventDefault(); action(); dialog.close(); save(); render(); };
    dialog.showModal();
  }
  function exportFile(name, text, type = "application/json") {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([text], { type }));
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 500);
  }
  function exportWorkouts(csv) {
    const rows = [["date", "routine", "exercise", "set", "reps", "weight_kg", "rir", "rpe", "rest_seconds", "pr"]];
    data.sessions.forEach(session => (session.exercises || []).forEach(ex => (ex.sets || []).forEach((set, index) => rows.push([session.date, session.routine, ex.name, index + 1, set.reps, set.weight, set.rir, set.rpe, set.rest, set.pr ? "yes" : ""]))));
    if (csv) {
      const text = rows.map(row => row.map(value => `"${String(value ?? "").replace(/"/g, '""')}"`).join(",")).join("\r\n");
      exportFile("stillpoint-workout-log.csv", text, "text/csv");
    } else exportFile("stillpoint-workout-log.json", JSON.stringify(data.sessions, null, 2));
  }
  function startWorkout(routine) {
    data.sessions.push({ id: uid(), date: todayKey(), routine: routine.name, note: "", exercises: [] });
    save();
    render();
    toast(`${routine.name} session started. Log sets from the exercise list.`);
  }
  function logExercise(routine, exerciseName) {
    const ex = routine.exercises.find(item => item.name === exerciseName);
    if (!ex) return;
    const last = sessionFor(ex.name);
    const formFields = [{ name: "setCount", label: "Number of sets", value: ex.sets || 3, type: "number", min: 1 }, { name: "rest", label: "Rest between sets (sec)", value: ex.rest || 90, type: "number", min: 0 }];
    const previousBest = Math.max(0, ...data.sessions.flatMap(s => (s.exercises || []).filter(item => item.name === ex.name).flatMap(item => (item.sets || []).map(set => Number(set.weight) || 0))));
    showEditor(`${ex.name} · log sets`, formFields, values => {
      const count = Math.min(12, Math.max(1, asNum(values.setCount)));
      const inputs = [...editorBody.querySelectorAll(".set-entry")];
      const sets = inputs.map(row => ({ reps: asNum(row.querySelector('[data-col="reps"]').value), weight: asNum(row.querySelector('[data-col="weight"]').value), rir: row.querySelector('[data-col="rir"]').value, rpe: row.querySelector('[data-col="rpe"]').value, rest: asNum(values.rest) }));
      const pr = sets.some(set => set.weight > previousBest);
      sets.forEach(set => set.pr = set.weight > previousBest);
      const session = data.sessions[data.sessions.length - 1];
      if (!session || session.date !== todayKey() || session.routine !== routine.name) data.sessions.push({ id: uid(), date: todayKey(), routine: routine.name, note: "", exercises: [] });
      const activeSession = data.sessions[data.sessions.length - 1];
      activeSession.exercises = activeSession.exercises || [];
      activeSession.exercises.push({ name: ex.name, weight: Math.max(...sets.map(set => set.weight)), reps: sets.map(set => set.reps).join("/"), sets, pr });
      ex.weight = Math.max(...sets.map(set => set.weight));
      ex.rest = asNum(values.rest);
      toast(pr ? `Personal best recorded for ${ex.name}.` : `${ex.name} logged. Rest well.`);
    });
    const form = document.querySelector("#editor-form");
    const countInput = form.elements.setCount;
    const container = document.createElement("div"); container.className = "field full";
    container.innerHTML = `<label>Sets · reps · weight (kg) · RIR / RPE</label><div id="set-rows"></div><span class="tag high" id="pr-indicator" style="display:none;margin-top:7px">Potential weight PR</span><div class="muted" style="font-size:10px;margin-top:8px">${previousBest ? `Previous best: ${previousBest} kg. ` : "First logged session. "}Log reps in reserve and RPE if useful.</div>`;
    editorBody.appendChild(container);
    const renderSets = () => {
      const n = Math.min(12, Math.max(1, asNum(countInput.value)));
      document.querySelector("#set-rows").innerHTML = Array.from({ length: n }, (_, i) => `<div class="set-entry"><span>${i + 1}</span><input data-col="reps" type="number" min="0" placeholder="reps" aria-label="Set ${i + 1} reps"><input data-col="weight" type="number" min="0" step="0.5" value="${ex.weight}" aria-label="Set ${i + 1} weight kg"><input data-col="rir" type="number" min="0" max="10" placeholder="RIR" aria-label="Set ${i + 1} RIR"><input data-col="rpe" type="number" min="1" max="10" placeholder="RPE" aria-label="Set ${i + 1} RPE"></div>`).join("");
      document.querySelectorAll('[data-col="weight"]').forEach(input => input.addEventListener("input", () => {
        const potentialPr = [...document.querySelectorAll('[data-col="weight"]')].some(weight => asNum(weight.value) > previousBest);
        document.querySelector("#pr-indicator").style.display = potentialPr ? "inline-flex" : "none";
      }));
    };
    countInput.addEventListener("input", renderSets); renderSets();
  }
  function addOrEditRoutine(id) {
    const old = data.routines.find(r => r.id === id);
    const fields = [{ name: "name", label: "Routine name", value: old?.name || "", required: true }, { name: "days", label: "Training days (comma-separated)", value: old?.days.join(", ") || "Monday, Wednesday, Saturday, Sunday", full: true }, { name: "exercises", label: "Exercises (one per line: Name | sets | rep range | starting kg | rest seconds)", type: "textarea", value: old?.exercises.map(e => `${e.name} | ${e.sets} | ${e.reps} | ${e.weight} | ${e.rest || 90}`).join("\n") || "Bench press | 3 | 6-8 | 40 | 90", full: true }];
    showEditor(old ? "Edit routine" : "Create routine", fields, values => {
      const exercises = values.exercises.split("\n").map(line => line.split("|").map(part => part.trim())).filter(parts => parts[0]).map(parts => ({ name: parts[0], sets: asNum(parts[1]) || 3, reps: parts[2] || "8-10", weight: asNum(parts[3]), rest: asNum(parts[4]) || 90 }));
      const routine = { id: old?.id || uid(), name: values.name.trim(), days: values.days.split(",").map(day => day.trim()).filter(day => weekdays.includes(day)), exercises };
      if (old) Object.assign(old, routine); else data.routines.push(routine);
    });
  }
  function handleAction(action, target) {
    const index = Number(target.dataset.index);
    switch (action) {
      case "add-schedule": showEditor("Add schedule block", scheduleFields(), values => data.schedule.push({ ...values, tier: values.tier ? Number(values.tier) : null, done: false })); break;
      case "edit-schedule": {
        const item = data.schedule[index]; if (!item) break;
        showEditor("Edit schedule block", scheduleFields(item), values => Object.assign(item, { ...values, tier: values.tier ? Number(values.tier) : null }));
        editorBody.insertAdjacentHTML("beforeend", `<div class="field"><button type="button" class="button danger" id="delete-schedule">Delete this block</button></div>`);
        document.querySelector("#delete-schedule").onclick = () => { data.schedule.splice(index, 1); editor.close(); save(); render(); }; break;
      }
      case "toggle-task": { const item = data.schedule[index]; if (item) { item.done = !item.done; item.skipped = false; item.lastStatusDate = todayKey(); recordScheduleProgress(); save(); render(); } break; }
      case "low-battery": case "skip-day": {
        const previous = currentTasks().map(task => ({ done: task.done, skipped: task.skipped, lastStatusDate: task.lastStatusDate }));
        currentTasks().forEach(task => { task.done = false; task.skipped = true; task.lastStatusDate = todayKey(); });
        recordScheduleProgress();
        data.habits.resets.push({ date: todayKey(), note: "Low-battery day: made room for recovery." });
        save(); render();
        toast("Low-battery day marked. Tasks are skipped, not completed.", () => { currentTasks().forEach((task, i) => Object.assign(task, previous[i])); data.habits.resets.pop(); recordScheduleProgress(); });
        break;
      }
      case "skip-task": {
        const item = data.schedule[index]; if (!item || item.skipped) break;
        const previous = { skipped: item.skipped, done: item.done, lastStatusDate: item.lastStatusDate };
        item.skipped = true; item.done = false; item.lastStatusDate = todayKey();
        recordScheduleProgress();
        save(); render();
        toast("Task skipped for today. It remains in your plan.", () => { Object.assign(item, previous); recordScheduleProgress(); });
        break;
      }
      case "rebalance": {
        const candidates = data.schedule.filter(item => !item.done && item.type !== "Institute" && item.type !== "Off" && (item.skipped || item.energy === "high" || item.tier === 1));
        if (data.profile.crunch) candidates.sort((a, b) => Number(a.tier !== 1) - Number(b.tier !== 1) || Number(a.type !== "Career") - Number(b.type !== "Career"));
        let moved = 0, downgraded = 0;
        candidates.forEach(item => {
          const heavy = item.energy === "high" || item.tier === 1;
          if (item.skipped) {
            const start = weekdays.indexOf(item.day);
            const nextDays = Array.from({ length: 7 }, (_, offset) => weekdays[(start + offset + 1) % 7]).filter(day => day !== "Friday");
            const nextDay = nextDays.find(day => !heavy || data.schedule.filter(block => block.day === day && (block.energy === "high" || block.tier === 1)).length < data.profile.fatigueCap);
            if (nextDay) { item.day = nextDay; item.skipped = false; moved++; }
            else { item.title = `Minimum version: ${item.title}`; item.energy = "low"; item.end = ""; item.skipped = false; downgraded++; }
            return;
          }
          const overloadDays = weekdays.filter(day => data.schedule.filter(block => block.day === day && (block.energy === "high" || block.tier === 1) && block !== item).length >= data.profile.fatigueCap);
          if (!heavy || !overloadDays.includes(item.day)) return;
          const availableDays = weekdays.filter(day => day !== "Friday" && day !== item.day && data.schedule.filter(block => block.day === day && (block.energy === "high" || block.tier === 1)).length < data.profile.fatigueCap);
          const preferred = data.profile.crunch && item.tier === 1 ? availableDays.find(day => day === "Sunday") || availableDays[0] : availableDays[0];
          if (preferred) { item.day = preferred; moved++; }
          else { item.title = `Minimum version: ${item.title}`; item.energy = "low"; item.end = ""; downgraded++; }
        });
        save(); render(); toast(`Rebalanced ${moved} block(s); ${downgraded} shifted to minimum versions.`);
        break;
      }
      case "add-subject": {
        const tier = Number(target.dataset.tier);
        showEditor("Add subject", [{ name: "name", label: "Subject name", required: true }, { name: "minutes", label: "Minutes per block", value: 30, type: "number", min: 5 }], v => data.subjects.push({ name: v.name.trim(), tier, minutes: asNum(v.minutes) }));
        break;
      }
      case "edit-subject": {
        const subject = data.subjects[index]; if (!subject) break;
        showEditor("Edit subject", [{ name: "name", label: "Subject name", value: subject.name, required: true }, { name: "tier", label: "Tier", type: "select", value: subject.tier, options: [1, 2, 3].map(n => ({ value: n, label: `Tier ${n}` })) }, { name: "minutes", label: "Minutes per block", value: subject.minutes, type: "number", min: 5 }], v => Object.assign(subject, { name: v.name.trim(), tier: Number(v.tier), minutes: asNum(v.minutes) }));
        editorBody.insertAdjacentHTML("beforeend", `<div class="field"><button type="button" class="button danger" id="delete-subject">Delete subject</button></div>`);
        document.querySelector("#delete-subject").onclick = () => { data.subjects.splice(index, 1); editor.close(); save(); render(); }; break;
      }
      case "add-routine": addOrEditRoutine(); break;
      case "edit-routine": addOrEditRoutine(target.dataset.id); break;
      case "duplicate-routine": {
        const routine = data.routines.find(r => r.id === target.dataset.id); if (routine) { const copy = JSON.parse(JSON.stringify(routine)); copy.id = uid(); copy.name += " copy"; data.routines.push(copy); save(); render(); toast("Routine duplicated. Edit its days and exercises."); } break;
      }
      case "move-routine": {
        const position = data.routines.findIndex(routine => routine.id === target.dataset.id);
        const destination = position + Number(target.dataset.delta);
        if (position >= 0 && destination >= 0 && destination < data.routines.length) {
          [data.routines[position], data.routines[destination]] = [data.routines[destination], data.routines[position]];
          save(); render();
        }
        break;
      }
      case "delete-routine": {
        const routine = data.routines.find(r => r.id === target.dataset.id); if (routine) confirmDelete("Delete routine?", `${routine.name} will be removed. Existing workout logs stay in history.`, () => { data.routines = data.routines.filter(r => r !== routine); }); break;
      }
      case "start-session": { const routine = data.routines.find(r => r.id === target.dataset.id); if (routine) startWorkout(routine); break; }
      case "log-exercise": { const routine = data.routines.find(r => r.id === target.dataset.routine); if (routine) logExercise(routine, target.dataset.exercise); break; }
      case "export-workouts-csv": exportWorkouts(true); break;
      case "export-workouts-json": exportWorkouts(false); break;
      case "add-project": showEditor("New project", [{ name: "name", label: "Project name", required: true }, { name: "notes", label: "Short note", full: true }, { name: "steps", label: "Next steps (one per line)", type: "textarea", full: true }], v => data.projects.push({ name: v.name.trim(), notes: v.notes, steps: v.steps.split("\n").map(text => text.trim()).filter(Boolean).map(text => ({ text, done: false })) })); break;
      case "edit-project": { const p = data.projects[index]; if (!p) break; showEditor("Edit project", [{ name: "name", label: "Project name", value: p.name, required: true }, { name: "notes", label: "Short note", value: p.notes, full: true }], v => Object.assign(p, { name: v.name.trim(), notes: v.notes })); editorBody.insertAdjacentHTML("beforeend", `<div class="field"><button type="button" class="button danger" id="delete-project">Delete project</button></div>`); document.querySelector("#delete-project").onclick = () => { data.projects.splice(index, 1); editor.close(); save(); render(); }; break; }
      case "toggle-project-step": { const p = data.projects[Number(target.dataset.project)], step = p?.steps[Number(target.dataset.step)]; if (step) { step.done = target.checked; save(); } break; }
      case "add-project-step": { const p = data.projects[index]; if (p) showEditor("Add next step", [{ name: "text", label: "Small actionable step", required: true, full: true }], v => p.steps.push({ text: v.text.trim(), done: false })); break; }
      case "edit-project-step": { const p = data.projects[Number(target.dataset.project)], stepIndex = Number(target.dataset.step), step = p?.steps[stepIndex]; if (step) { showEditor("Edit next step", [{ name: "text", label: "Action", value: step.text, required: true, full: true }], v => step.text = v.text.trim()); editorBody.insertAdjacentHTML("beforeend", `<div class="field"><button type="button" class="button danger" id="delete-project-step">Delete this step</button></div>`); document.querySelector("#delete-project-step").onclick = () => { p.steps.splice(stepIndex, 1); editor.close(); save(); render(); }; } break; }
      case "edit-nutrition": showEditor("Edit nutrition targets", [{ name: "calories", label: "Daily calorie target", value: data.nutrition.calories, type: "number", min: 0 }, { name: "protein", label: "Daily protein target (g)", value: data.nutrition.protein, type: "number", min: 0 }, { name: "water", label: "Water reminder cups", value: data.nutrition.water, type: "number", min: 1 }], v => Object.assign(data.nutrition, { calories: asNum(v.calories), protein: asNum(v.protein), water: Math.min(20, asNum(v.water)) })); break;
      case "meal-check": {
        const check = data.nutrition.checkins[todayKey()] = data.nutrition.checkins[todayKey()] || { calories: 0, protein: 0, water: 0 };
        const meal = data.nutrition.meals[Number(target.dataset.index)]; check[`meal${target.dataset.index}`] = target.checked;
        check.calories = Math.max(0, (Number(check.calories) || 0) + (target.checked ? Number(meal?.calories || 0) : -Number(meal?.calories || 0)));
        check.protein = Math.max(0, (Number(check.protein) || 0) + (target.checked ? Number(meal?.protein || 0) : -Number(meal?.protein || 0)));
        save(); render(); break;
      }
      case "water": { const check = data.nutrition.checkins[todayKey()] = data.nutrition.checkins[todayKey()] || { calories: 0, protein: 0, water: 0 }; check.water = Number(target.dataset.index) + 1 === check.water ? Number(target.dataset.index) : Number(target.dataset.index) + 1; save(); render(); break; }
      case "add-meal": showEditor("Add meal anchor", [{ name: "name", label: "Meal", required: true }, { name: "calories", label: "Approx. calories", type: "number", min: 0 }, { name: "protein", label: "Approx. protein (g)", type: "number", min: 0 }], v => data.nutrition.meals.push({ name: v.name, calories: asNum(v.calories), protein: asNum(v.protein) })); break;
      case "edit-meal": { const m = data.nutrition.meals[index]; if (m) showEditor("Edit meal anchor", [{ name: "name", label: "Meal", value: m.name, required: true }, { name: "calories", label: "Approx. calories", value: m.calories, type: "number", min: 0 }, { name: "protein", label: "Approx. protein (g)", value: m.protein, type: "number", min: 0 }], v => Object.assign(m, { name: v.name, calories: asNum(v.calories), protein: asNum(v.protein) })); break; }
      case "quick-calories": { const check = data.nutrition.checkins[todayKey()] = data.nutrition.checkins[todayKey()] || { calories: 0, protein: 0, water: 0 }; check.calories = Number(check.calories || 0) + 250; save(); render(); break; }
      case "quick-protein": { const check = data.nutrition.checkins[todayKey()] = data.nutrition.checkins[todayKey()] || { calories: 0, protein: 0, water: 0 }; check.protein = Number(check.protein || 0) + 20; save(); render(); break; }
      case "save-nutrition-checkin": { const check = data.nutrition.checkins[todayKey()] = data.nutrition.checkins[todayKey()] || {}; check.calories = asNum(document.querySelector("#calorie-input").value); check.protein = asNum(document.querySelector("#protein-input").value); save(); render(); toast("Today's nutrition check-in saved."); break; }
      case "add-language": showEditor("Add language", [{ name: "name", label: "Language", required: true }, { name: "mode", label: "Study / fluency focus", full: true }, { name: "tasks", label: "Daily practice queue (one per line)", type: "textarea", value: "Listen and shadow 10 min\nReview 5 vocabulary cards\nSpeak for 3 minutes\nRead a short passage", full: true }], v => data.languages.push({ name: v.name.trim(), mode: v.mode, tasks: v.tasks.split("\n").map(s => s.trim()).filter(Boolean) })); break;
      case "edit-language": { const l = data.languages[index]; if (l) showEditor("Edit language queue", [{ name: "name", label: "Language", value: l.name, required: true }, { name: "mode", label: "Study / fluency focus", value: l.mode, full: true }, { name: "tasks", label: "Daily practice queue (one per line)", type: "textarea", value: l.tasks.join("\n"), full: true }], v => Object.assign(l, { name: v.name.trim(), mode: v.mode, tasks: v.tasks.split("\n").map(s => s.trim()).filter(Boolean) })); break; }
      case "add-language-task": { const l = data.languages[index]; if (l) showEditor("Add practice", [{ name: "task", label: "Practice item", required: true, full: true }], v => l.tasks.push(v.task.trim())); break; }
      case "habit-check": { setDone(target.dataset.key, target.checked); render(); break; }
      case "reveal-srs": target.classList.toggle("revealed"); break;
      case "add-srs": showEditor("Add SRS card", [{ name: "q", label: "Prompt", required: true, full: true }, { name: "a", label: "Answer", type: "textarea", required: true, full: true }], v => data.habits.srs.push({ q: v.q, a: v.a })); break;
      case "edit-profile": showEditor("Personal defaults", [{ name: "name", label: "Name", value: data.profile.name }, { name: "fatigueCap", label: "Heavy blocks / day cap", type: "number", value: data.profile.fatigueCap, min: 1 }, { name: "decompression", label: "After-institute decompression ritual", value: data.profile.decompression, full: true }, { name: "quietCue", label: "Bed-for-sleep cue", value: data.profile.quietCue, full: true }], v => Object.assign(data.profile, { name: v.name.trim(), fatigueCap: Math.max(1, asNum(v.fatigueCap)), decompression: v.decompression, quietCue: v.quietCue })); break;
      case "edit-habits": showEditor("Quiet reset & habit defaults", [{ name: "cleanSince", label: "Clean-days counter start (YYYY-MM-DD)", value: data.habits.cleanSince, type: "date" }, { name: "intention", label: "If / then intention", value: data.habits.intention, full: true }, { name: "starter", label: "2-minute starter", value: data.habits.starter, full: true }, { name: "friction", label: "Friction audit / change", value: data.habits.friction, full: true }], v => Object.assign(data.habits, { cleanSince: v.cleanSince || todayKey(), intention: v.intention, starter: v.starter, friction: v.friction })); break;
      case "edit-replacement": {
        const r = data.habits.replacements[index];
        if (r) {
          showEditor("Edit If / Then replacement", [{ name: "trigger", label: "Trigger tag", value: r.trigger, required: true }, { name: "action", label: "Then replacement action", value: r.action, full: true, required: true }], v => Object.assign(r, v));
          editorBody.insertAdjacentHTML("beforeend", `<div class="field"><button type="button" class="button danger" id="delete-replacement">Delete this rule</button></div>`);
          document.querySelector("#delete-replacement").onclick = () => { data.habits.replacements.splice(index, 1); editor.close(); save(); render(); };
        }
        break;
      }
      case "add-replacement": showEditor("Add If / Then replacement", [{ name: "trigger", label: "Trigger tag", value: data.habits.triggers[0] || "", required: true }, { name: "action", label: "Then replacement action", full: true, required: true }], v => data.habits.replacements.push(v)); break;
      case "edit-triggers": showEditor("Edit trigger tags", [{ name: "tags", label: "Comma-separated trigger tags", value: data.habits.triggers.join(", "), full: true }], v => { data.habits.triggers = v.tags.split(",").map(x => x.trim()).filter(Boolean); }); break;
      case "show-trigger": { const t = data.habits.triggers; toast(t.length ? `Pause and notice: ${t[Math.floor(Math.random() * t.length)]}.` : "Pause, notice what is happening, and choose a small helpful action."); break; }
      case "urge-timer": { timerMode = 90; timerRemaining = 90; showEditor("90-second urge surfing", [{ name: "note", label: "Let the urge rise and fall. Breathe slowly; no action is required.", value: "Notice the sensation. Breathe. Wait for the wave to change.", type: "textarea", full: true }], () => {}); editor.querySelector(".modal-actions").innerHTML = `<button type="button" class="button subtle" data-close>Close</button><button type="button" class="button primary" id="urge-start">Start 90 seconds</button>`; document.querySelector("#urge-start").onclick = () => { editor.close(); startCountdown(90, "Urge surf"); }; break; }
      case "log-reset": { showEditor("Gentle reset log", [{ name: "note", label: "What would help you return kindly? (optional)", value: "I noticed, and I am choosing the next helpful step.", type: "textarea", full: true }], v => { data.habits.resets.push({ date: todayKey(), note: v.note }); data.habits.cleanSince = todayKey(); }); break; }
      case "weekly-reset": showEditor("Weekly reset", [{ name: "reflection", label: "What helped this week?", type: "textarea", value: "", full: true }, { name: "next", label: "One thing to make easier next week", type: "textarea", value: "", full: true }], v => { data.habits.wins.push({ date: todayKey(), text: `Weekly reset: ${v.next || v.reflection}` }); }); break;
      case "starter": toast(`Start here: ${data.habits.starter}`); break;
      case "micro-win": showEditor("Capture a micro-win", [{ name: "text", label: "What small thing did you do?", required: true, full: true }], v => data.habits.wins.push({ date: todayKey(), text: v.text.trim() })); break;
      case "edit-focus": showEditor("Focus timer defaults", [{ name: "focusMinutes", label: "Focus interval (minutes)", type: "number", value: data.focusMinutes, min: 1 }], v => data.focusMinutes = Math.min(180, asNum(v.focusMinutes))); break;
      case "timer-mode": { timerMode = asNum(target.dataset.minutes) * 60; timerRemaining = timerMode; document.querySelectorAll(".tab").forEach(tab => tab.classList.toggle("active", tab === target)); updateTimer(); break; }
      case "timer-start": startCountdown(timerRemaining || timerMode, "Focus"); break;
      case "timer-reset": clearInterval(timerInterval); timerInterval = null; timerRemaining = timerMode; document.querySelector("#timer-dock").hidden = true; updateTimer(); document.querySelector("#timer-label").textContent = "Ready when you are"; break;
      case "timer-stop": clearInterval(timerInterval); timerInterval = null; document.querySelector("#timer-dock").hidden = true; toast(`${activeTimerLabel} timer stopped.`); break;
      case "rest-timer": { const seconds = asNum(target.dataset.seconds) || 90; startCountdown(seconds, "Rest"); toast(`Rest timer started: ${seconds} seconds.`); break; }
      case "add-parking": showEditor("Park a distraction", [{ name: "text", label: "Thought to return to later", required: true, full: true }], v => data.habits.parking.push({ text: v.text.trim() })); break;
      case "resolve-parking": data.habits.parking.splice(index, 1); save(); render(); break;
      case "audio-mode": toast(`Audio-first ${data.languages[index]?.name || "practice"}: choose one clip and shadow at a comfortable pace.`); break;
      case "audio-prompt": toast(target.dataset.prompt); break;
      case "mobile-more": { const menu = document.querySelector("#mobile-more-menu"); menu.hidden = !menu.hidden; break; }
      case "export-json": exportFile("stillpoint-backup.json", JSON.stringify(data, null, 2)); break;
      case "import-json": document.querySelector("#import-file").click(); break;
      case "toggle-crunch": data.profile.crunch = !data.profile.crunch; save(); render(); toast(data.profile.crunch ? "Crunch mode on. Edits are preserved." : "Crunch mode off."); break;
      case "privacy-toggle": data.profile.hidePrivate = !data.profile.hidePrivate; save(); render(); break;
    }
  }
  function updateTimer() {
    const time = `${String(Math.floor(timerRemaining / 60)).padStart(2, "0")}:${String(timerRemaining % 60).padStart(2, "0")}`;
    const timer = document.querySelector("#focus-timer");
    if (timer) timer.textContent = time;
    const dock = document.querySelector("#timer-dock");
    if (dock && timerInterval) {
      dock.hidden = false;
      document.querySelector("#timer-dock-label").textContent = activeTimerLabel;
      document.querySelector("#timer-dock-time").textContent = time;
    }
  }
  function startCountdown(seconds, label) {
    clearInterval(timerInterval); timerRemaining = seconds; activeTimerLabel = label;
    const onPage = data.currentPage === "tools";
    const tick = () => {
      timerRemaining = Math.max(0, timerRemaining - 1);
      updateTimer();
      if (timerRemaining <= 0) {
        clearInterval(timerInterval); timerInterval = null;
        const labelElement = document.querySelector("#timer-label");
        if (onPage && labelElement) labelElement.textContent = "Finished — take one gentle breath.";
        document.querySelector("#timer-dock").hidden = true;
        toast(`${label} timer complete.`);
      }
    };
    if (onPage) document.querySelector("#timer-label").textContent = `${label} in progress`;
    timerInterval = setInterval(tick, 1000);
    updateTimer();
  }
  document.addEventListener("click", event => {
    const close = event.target.closest("[data-close]");
    if (close) { editor.close(); return; }
    const nav = event.target.closest("[data-page]");
    if (nav) { data.currentPage = nav.dataset.page; save(); render(); document.querySelector("#mobile-more-menu").hidden = true; window.scrollTo(0, 0); return; }
    const action = event.target.closest("[data-action]");
    if (action && action.tagName !== "INPUT") handleAction(action.dataset.action, action);
  });
  document.addEventListener("change", event => {
    const action = event.target.closest("[data-action]");
    if (action && action.type === "checkbox") handleAction(action.dataset.action, action);
  });
  document.querySelector("#privacy-toggle").addEventListener("click", () => handleAction("privacy-toggle", {}));
  document.querySelector("#import-file").addEventListener("change", async event => {
    const file = event.target.files[0]; if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const requiredArrays = ["schedule", "subjects", "routines", "sessions", "projects", "languages"];
      const validArrays = parsed && requiredArrays.every(key => Array.isArray(parsed[key]));
      const validNutrition = parsed?.nutrition && Array.isArray(parsed.nutrition.meals) && parsed.nutrition.checkins && typeof parsed.nutrition.checkins === "object";
      const validHabits = parsed?.habits && ["triggers", "replacements", "resets", "wins", "parking", "srs"].every(key => Array.isArray(parsed.habits[key])) && parsed.habits.completion && typeof parsed.habits.completion === "object";
      if (!parsed || typeof parsed !== "object" || !validArrays || !parsed.profile || typeof parsed.profile !== "object" || !validNutrition || !validHabits) {
        throw new Error("This does not look like a complete Stillpoint backup. Current data was not changed.");
      }
      data = Object.assign(freshData(), parsed);
      save(); render(); toast("Backup imported.");
    } catch (error) { toast(`Import failed: ${error.message}`); }
    event.target.value = "";
  });
  let installPrompt;
  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault(); installPrompt = event; document.querySelector("#install-button").hidden = false;
  });
  document.querySelector("#install-button").addEventListener("click", async () => {
    if (!installPrompt) return;
    installPrompt.prompt(); await installPrompt.userChoice; installPrompt = null;
    document.querySelector("#install-button").hidden = true;
  });
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(error => console.warn("Service worker registration failed:", error)));
  }
  render();
})();
