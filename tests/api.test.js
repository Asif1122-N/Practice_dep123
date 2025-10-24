import request from "supertest";
import express from "express";
import routes from "../src/routes.js";

function appFactory(){
  const app = express(); app.use(express.json()); app.use(routes); return app;
}

const app = appFactory();

await (async () => {
  await request(app).get("/api/health").expect(200);

  let res = await request(app).post("/api/tasks").send({ title: "T1", priority: "high" }).expect(201);
  const id = res.body.id;

  await request(app).get("/api/tasks").expect(200).expect(r => {
    if (!Array.isArray(r.body) || r.body.length !== 1) throw new Error("missing task");
  });

  await request(app).patch(`/api/tasks/${id}/toggle`).expect(200);
  await request(app).delete(`/api/tasks/${id}`).expect(204);
})();
