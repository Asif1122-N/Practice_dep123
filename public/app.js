const listEl = document.getElementById("list");
const formEl = document.getElementById("newTask");
const titleEl = document.getElementById("title");
const prioEl = document.getElementById("priority");
const footerEl = document.getElementById("footer");

async function fetchTasks() {
  const r = await fetch("/api/tasks");
  const data = await r.json();
  render(data);
}
function render(items) {
  listEl.innerHTML = "";
  // sort by priority (High > Normal > Low), then not-done first
  const score = p => ({high: 0, normal: 1, low: 2}[p] ?? 1);
  items.sort((a,b)=> score(a.priority)-score(b.priority) || (a.done - b.done));
  for (const t of items) {
    const li = document.createElement("li");
    li.innerHTML = `
      <span class="title ${t.done ? "done": ""}">[${t.priority}] ${t.title}</span>
      <button data-id="${t.id}" data-act="toggle">${t.done ? "Undo" : "Done"}</button>
      <button data-id="${t.id}" data-act="delete">Delete</button>
    `;
    listEl.appendChild(li);
  }
}

listEl.addEventListener("click", async (e) => {
  const btn = e.target.closest("button"); if (!btn) return;
  const id = btn.dataset.id;
  const act = btn.dataset.act;
  if (act === "toggle") await fetch(`/api/tasks/${id}/toggle`, { method: "PATCH" });
  if (act === "delete") await fetch(`/api/tasks/${id}`, { method: "DELETE" });
  fetchTasks();
});

formEl.addEventListener("submit", async (e) => {
  e.preventDefault();
  await fetch("/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: titleEl.value, priority: prioEl.value })
  });
  titleEl.value = "";
  fetchTasks();
});

async function loadVersion() {
  try {
    const r = await fetch("/version.json");
    const v = await r.json();
    footerEl.textContent = `ENV: ${v.env || "local"} • SHA: ${v.git_sha || "dev"} • Built: ${v.built_at || ""}`;
  } catch {
    footerEl.textContent = "ENV: local • SHA: dev";
  }
}

fetchTasks();
loadVersion();
