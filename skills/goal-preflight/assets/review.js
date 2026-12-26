"use strict";

const byId = id => document.getElementById(id);
const {goal, title, questions, repo} = JSON.parse(byId("data").textContent);
const index = new Map(questions.map(q => [q.id, q]));
const storageKey = "preflight-v1:" + goal;
const buttons = document.querySelectorAll("[data-choice]");
const queue = byId("queue");
const note = byId("note");
const sidebar = document.querySelector("aside");
let answers = {};
let current;
let visible = [];
let snapshot = null;
let writable = true;

function warn(message) {
  byId("notice").hidden = !message;
  byId("notice").textContent = message;
}

function unpack(raw) {
  const data = JSON.parse(raw);
  if (data?.format !== "preflight-v1" || data.goal !== goal ||
      !data.answers || typeof data.answers !== "object" || Array.isArray(data.answers)) {
    throw Error("Wrong goal or format");
  }
  const result = {};
  for (const [id, answer] of Object.entries(data.answers)) {
    if (!/^[A-Z][A-Z0-9]*-[0-9]+$/.test(id) ||
        !["", "yes", "no", "comment"].includes(answer?.choice) ||
        typeof answer.comment !== "string" || answer.comment.length > 2000 ||
        typeof answer.revision !== "string" || !/^[a-f0-9]{64}$/.test(answer.revision) ||
        Object.keys(answer).length !== 3) {
      throw Error("Invalid decision");
    }
    result[id] = answer;
  }
  return result;
}

function packed() {
  return JSON.stringify({format: "preflight-v1", goal, answers});
}

function persist() {
  if (repo && linkedFile) {
    saveFile();
    return;
  }
  if (!writable) return;
  try {
    if (localStorage.getItem(storageKey) !== snapshot) {
      writable = false;
      byId("save").textContent = "Not saved";
      warn("The draft changed in another tab. Export this copy before reloading.");
      return;
    }
    const next = packed();
    localStorage.setItem(storageKey, next);
    snapshot = next;
    byId("save").textContent = repo ? "Browser draft only" : "Saved in this browser";
  } catch {
    writable = false;
    byId("save").textContent = "Not saved";
    warn("Browser storage unavailable. Export answers before closing.");
  }
}

function state(q) {
  const a = answers[q.id];
  if (!a) return "open";
  if (a.revision !== q.revision) return "changed";
  if (!a.choice || a.choice === "comment" || a.choice === q.followUp) return "discuss";
  return a.choice;
}

function decided(q) {
  return ["yes", "no"].includes(state(q));
}

function matches(q) {
  const topic = byId("topic").value;
  if (topic && topic !== q.topic) return false;
  const term = byId("search").value.toLowerCase().trim();
  if (term && ![q.id, q.question, q.context, q.topic, q.yes, q.no, q.source]
      .join(" ").toLowerCase().includes(term)) return false;
  switch (byId("filter").value) {
    case "open": return !decided(q);
    case "decided": return decided(q);
    case "discuss": return state(q) === "discuss";
    case "notes": return Boolean(answers[q.id]?.comment.trim());
    case "Default": return q.kind === "Default";
    case "Conflict": return q.kind === "Conflict";
    default: return true;
  }
}

function rich(element, text) {
  element.replaceChildren();
  text.split("\x60").forEach((part, i) => {
    if (i % 2 === 0) element.append(part);
    else {
      const code = document.createElement("code");
      code.textContent = part;
      element.append(code);
    }
  });
}

function progress() {
  const count = questions.filter(decided).length;
  byId("count").textContent = count + " / " + questions.length + " decided";
  byId("progress").value = count;
}

const labels = {open: "Open", changed: "Changed", yes: "Yes", no: "No", discuss: "Discussion"};
function drawQueue() {
  queue.replaceChildren();
  for (const q of visible) {
    const row = document.createElement("button");
    const meta = document.createElement("span");
    const status = document.createElement("span");
    const preview = document.createElement("span");
    meta.className = "line";
    status.className = state(q);
    status.textContent = labels[state(q)];
    meta.append(q.id, status);
    preview.className = "preview";
    preview.textContent = (q.kind === "Default" ? q.context : q.question).replaceAll("\x60", "");
    row.append(meta, preview);
    row.setAttribute("aria-current", String(q === current));
    row.onclick = () => {
      toggleQueue(false);
      show(q, true);
    };
    queue.append(row);
  }
}

function updateChoice() {
  const a = answers[current.id];
  const choice = state(current) === "changed" ? "" : a?.choice;
  const parts = [current.topic, current.id, current.kind];
  if (state(current) === "changed") parts.push("Changed. Choose again");
  else if (choice && choice === current.followUp) parts.push("Needs follow-up");
  byId("area").textContent = parts.join(" \u00b7 ");
  for (const button of buttons) {
    button.setAttribute("aria-pressed", String(button.dataset.choice === choice));
  }
  byId("clear").disabled = !choice;
  byId("limit").textContent = note.value.length + " / 2000";
  byId("pending").disabled = !questions.some(q => q !== current && matches(q) && !decided(q));
  progress();
}

function remember(choice) {
  if (!current) return;
  const oldState = state(current);
  const id = current.id;
  if (!choice && !note.value) delete answers[id];
  else answers[id] = {revision: current.revision, choice, comment: note.value};
  persist();
  updateChoice();
  if (oldState !== state(current)) drawQueue();
}

function show(q, focus = false) {
  current = q;
  // Keep the active row visible until navigation, even if the answer changes its filter.
  visible = questions.filter(item => item === q || matches(item));
  drawQueue();
  progress();
  byId("empty").hidden = Boolean(q);
  byId("review").hidden = !q;
  if (!q) return;
  const position = visible.indexOf(q);
  byId("position").textContent = (position + 1) + " of " + visible.length;
  rich(byId("prompt"), q.question);
  rich(byId("context"), q.context);
  rich(byId("yes"), q.yes);
  rich(byId("no"), q.no);
  byId("example").hidden = !q.code;
  byId("example").textContent = q.code || "";
  byId("details").open = false;
  byId("details").hidden = !q.detail && !q.source;
  rich(byId("detail"), [q.detail, q.source].filter(Boolean).join("  "));
  const previous = answers[q.id];
  note.value = previous?.comment || "";
  byId("prev").disabled = position === 0;
  byId("next").disabled = position === visible.length - 1;
  updateChoice();
  const selected = queue.children[position];
  if (selected.offsetTop < queue.scrollTop ||
      selected.offsetTop + selected.offsetHeight > queue.scrollTop + queue.clientHeight) {
    queue.scrollTop = selected.offsetTop - queue.clientHeight / 3;
  }
  if (focus) {
    document.querySelector("main").scrollTop = 0;
    byId("prompt").focus({preventScroll: true});
    if (matchMedia("(max-width: 760px)").matches) window.scrollTo(0, 0);
  }
  try { localStorage.setItem(storageKey + ":current", q.id); } catch {}
}

function toggleQueue(open) {
  sidebar.classList.toggle("expanded", open);
  byId("browse").setAttribute("aria-expanded", String(open));
  byId("browse").textContent = open ? "Close queue" : "Browse questions";
}

function refresh() {
  show(questions.find(matches));
}

function nextOpen() {
  const i = questions.indexOf(current);
  const order = questions.slice(i + 1).concat(questions.slice(0, i));
  const next = order.find(q => matches(q) && !decided(q));
  if (next) show(next, true);
}

function exportAnswers() {
  const url = URL.createObjectURL(new Blob([packed()], {type: "application/json"}));
  const link = document.createElement("a");
  link.href = url;
  link.download = goal + ".answers.local.json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function importAnswers(event) {
  const file = event.target.files[0];
  event.target.value = "";
  if (!file) return;
  try {
    if (file.size > 8 * 1024 * 1024) throw Error("Too large");
    const incoming = unpack(await file.text());
    const ids = Object.keys(incoming);
    if (ids.some(id => !index.has(id) || index.get(id).revision !== incoming[id].revision)) {
      warn("This file contains changed or retired questions. Nothing imported.");
      return;
    }
    const conflicts = ids.filter(id => answers[id] &&
      (answers[id].choice !== incoming[id].choice || answers[id].comment !== incoming[id].comment ||
       answers[id].revision !== incoming[id].revision));
    if (conflicts.length && !confirm("Replace existing answers for " + conflicts.join(", ") + "?")) return;
    if (writable) warn("");
    Object.assign(answers, incoming);
    persist();
    show(current || questions.find(matches));
  } catch {
    warn("Invalid answer file or wrong goal. Nothing imported.");
  }
}

async function start() {
  document.title = title + " | Decisions";
  byId("title").textContent = title;
  byId("progress").max = questions.length;
  for (const topic of [...new Set(questions.map(q => q.topic))].sort()) {
    byId("topic").add(new Option(topic, topic));
  }
  let last;
  try {
    snapshot = localStorage.getItem(storageKey);
    if (snapshot) {
      answers = unpack(snapshot);
      byId("save").textContent = repo ? "Browser draft only" : "Saved in this browser";
    }
    last = index.get(localStorage.getItem(storageKey + ":current"));
  } catch {
    writable = false;
    byId("save").textContent = "Not saved";
    warn("Local draft unavailable. Export answers before closing.");
  }
  const retired = Object.keys(answers).filter(id => !index.has(id));
  if (retired.length) {
    warn("Retired questions in this draft. Export a backup before removing them.");
    if (confirm("Remove retired entries from the current draft: " + retired.join(", ") + "?")) {
      for (const id of retired) delete answers[id];
      warn("");
      persist();
    }
  }
  byId("import").onclick = () => byId("file").click();
  byId("file").onchange = importAnswers;
  byId("export").onclick = exportAnswers;
  byId("browse").onclick = () => toggleQueue(!sidebar.classList.contains("expanded"));
  byId("topic").onchange = byId("filter").onchange = byId("search").oninput = refresh;
  byId("reset").onclick = () => {
    byId("search").value = byId("topic").value = byId("filter").value = "";
    refresh();
  };
  byId("prev").onclick = () => show(visible[visible.indexOf(current) - 1], true);
  byId("next").onclick = () => show(visible[visible.indexOf(current) + 1], true);
  byId("pending").onclick = nextOpen;
  byId("clear").onclick = () => remember("");
  for (const button of buttons) {
    button.onclick = () => {
      remember(button.dataset.choice);
      if (button.dataset.choice === "comment") note.focus();
    };
  }
  note.oninput = () => remember(state(current) === "changed" ? "" : answers[current.id]?.choice || "");
  show(last || questions[0]);
  if (repo) {
    byId("save").textContent = "Browser draft only";
    await connectFile();
  }
}

if (location.protocol === "file:" && window.top === window) {
  start();
} else {
  document.body.textContent = "Open the local HTML file in its own browser tab.";
}
