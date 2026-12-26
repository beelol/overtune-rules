"use strict";

// A browser file handle is granted by the user, never inferred from a path.
let linkedFile;
let baseline;
let saving = false;
let unsaved = false;

async function handleStore(handle) {
  const db = await new Promise((resolve, reject) => {
    const req = indexedDB.open("goal-preflight", 1);
    req.onupgradeneeded = () => req.result.createObjectStore("links");
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction("links", handle ? "readwrite" : "readonly");
      const store = tx.objectStore("links");
      const req = handle ? store.put(handle, storageKey) : store.get(storageKey);
      tx.oncomplete = () => resolve(req.result);
      tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}

function filePrompt(q) {
  return q.context + " / " + q.question + " Yes: " + q.yes + " No: " + q.no;
}

async function readFile(handle) {
  const file = await handle.getFile();
  if (file.name !== "decisions.local.json" || file.size > 8 * 1024 * 1024) throw Error();
  return file.text();
}

function parseFile(raw) {
  const doc = JSON.parse(raw);
  if (doc?.format !== "goal-decisions-v1" || doc.goal !== goal || Object.keys(doc).length !== 3 ||
      !doc.answers || typeof doc.answers !== "object" || Array.isArray(doc.answers)) throw Error();
  const rows = {};
  for (const [id, item] of Object.entries(doc.answers)) {
    const {question, ...answer} = item;
    if (!/^[A-Z][A-Z0-9]*-[0-9]+$/.test(id) || typeof question !== "string") throw Error();
    const q = index.get(id);
    if (q && answer.revision === q.revision && question !== filePrompt(q)) throw Error();
    rows[id] = answer;
  }
  const all = unpack(JSON.stringify({format: "preflight-v1", goal, answers: rows}));
  return Object.fromEntries(Object.entries(all).filter(([id, a]) => index.has(id) && (a.choice || a.comment)));
}

function fileContents() {
  const doc = JSON.parse(baseline);
  for (const q of questions) {
    const a = answers[q.id] || {choice: "", comment: "", revision: q.revision};
    // Preserve the original prompt for a stale decision until it is revisited.
    if (a.revision !== q.revision) continue;
    doc.answers[q.id] = {question: filePrompt(q), choice: a.choice, comment: a.comment, revision: a.revision};
  }
  return JSON.stringify(doc, null, 2) + "\n";
}

async function writeFile(text) {
  if (await readFile(linkedFile) !== baseline) throw Error("changed");
  if (text === baseline) return;
  const stream = await linkedFile.createWritable({mode: "exclusive"});
  try {
    await stream.write(text);
    if (await readFile(linkedFile) !== baseline) throw Error("changed");
    await stream.close();
    baseline = text;
  } catch (error) {
    await stream.abort().catch(() => {});
    throw error;
  }
}

async function saveFile() {
  unsaved = true;
  if (saving) return;
  saving = true;
  byId("save").textContent = "Saving...";
  try {
    while (unsaved) {
      unsaved = false;
      const text = fileContents();
      if (navigator.locks) await navigator.locks.request(storageKey, () => writeFile(text));
      else await writeFile(text);
    }
    byId("save").textContent = "Saved to decisions.local.json";
    byId("link").hidden = true;
    warn("");
    try {
      if (snapshot && localStorage.getItem(storageKey) === snapshot) {
        localStorage.removeItem(storageKey);
        snapshot = null;
      }
    } catch {}
  } catch (error) {
    unsaved = true;
    byId("save").textContent = "Not saved";
    byId("link").hidden = false;
    byId("link").textContent = "Retry save";
    byId("link").onclick = saveFile;
    warn(error.message === "changed"
      ? "The file changed elsewhere. Your edits are still here. Back them up before reloading."
      : "Could not save the file. Check write access and retry.");
  } finally {
    saving = false;
  }
}

async function linkFile(handle) {
  const raw = await readFile(handle);
  const disk = parseFile(raw);
  const drafts = Object.keys(answers);
  const conflicts = drafts.filter(id => disk[id] && (disk[id].choice !== answers[id].choice ||
    disk[id].comment !== answers[id].comment || disk[id].revision !== answers[id].revision));
  if (conflicts.length && !confirm("Replace file choices with the browser draft for " +
      conflicts.join(", ") + "? Cancel keeps the file unchanged.")) {
    warn("File not linked. The browser draft and file differ.");
    return;
  }
  if (drafts.some(id => !index.has(id) || index.get(id).revision !== answers[id].revision)) {
    warn("The browser draft includes changed questions. Review them before linking.");
    return;
  }
  baseline = raw;
  linkedFile = handle;
  answers = {...disk, ...answers};
  show(current || questions.find(matches));
  await saveFile();
  await handleStore(handle).catch(() => {});
}

async function connectFile() {
  const link = byId("link");
  byId("export").textContent = "Backup";
  byId("export").classList.remove("solid");
  if (!window.showOpenFilePicker) {
    warn("This browser cannot link files. Edit decisions.local.json directly or open this page in a browser with file access.");
    return;
  }
  const permission = {mode: "readwrite"};
  window.addEventListener("beforeunload", confirmPending);
  link.hidden = false;
  link.disabled = true;
  link.title = "Choose decisions.local.json in the project root";
  const workspace = document.querySelector(".workspace");
  workspace.inert = true;
  let stored;
  try {
    stored = await handleStore().catch(() => null);
    if (stored && await stored.queryPermission(permission) === "granted") {
      await linkFile(stored);
    }
  } catch {
    stored = null;
    warn("Could not reopen decisions.local.json. Choose the file in the project root.");
  } finally {
    workspace.inert = false;
    link.disabled = false;
  }
  if (linkedFile) return;
  if (stored) link.textContent = "Reconnect file";
  link.onclick = async () => {
    try {
      if (stored && await stored.requestPermission(permission) === "granted") {
        await linkFile(stored);
        return;
      }
      const [handle] = await window.showOpenFilePicker({
        id: "goal-decisions", types: [{description: "decisions.local.json", accept: {"application/json": [".json"]}}]
      });
      if (handle.name !== "decisions.local.json") throw Error();
      if (await handle.requestPermission(permission) === "granted") await linkFile(handle);
      else warn("File permission was not granted. Changes are browser-only.");
    } catch (error) {
      if (error.name !== "AbortError") warn("Choose the original decisions.local.json file for this goal.");
    } finally {
      stored = null;
      if (!linkedFile) link.textContent = "Link decisions file";
    }
  };
}

function confirmPending(event) {
  if (!unsaved && !saving) return;
  event.preventDefault();
  event.returnValue = true;
}
