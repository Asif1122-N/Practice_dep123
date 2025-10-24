import { Router } from "express";
const router = Router();

// In-memory store (resets on restart)
let tasks = [];      // { id, title, priority, done }
let nextId = 1;

router.get("/api/health", (_req, res) => {
  res.json({ ok: true, env: process.env.APP_ENV || "local" });
});

router.get("/api/tasks", (_req, res) => res.json(tasks));

router.post("/api/tasks", (req, res) => {
  const { title = "", priority = "normal" } = req.body || {};
  if (!title.trim()) return res.status(400).json({ error: "title required" });
  const task = { id: nextId++, title: title.trim(), priority, done: false };
  tasks.push(task);
  res.status(201).json(task);
});

router.patch("/api/tasks/:id/toggle", (req, res) => {
  const id = Number(req.params.id);
  const t = tasks.find(x => x.id === id);
  if (!t) return res.status(404).json({ error: "not found" });
  t.done = !t.done;
  res.json(t);
});

router.delete("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const before = tasks.length;
  tasks = tasks.filter(x => x.id !== id);
  if (tasks.length === before) return res.status(404).json({ error: "not found" });
  res.status(204).send();
});

export default router;
