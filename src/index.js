import express from "express";
import cors from "cors";
import routes from "./routes.js";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));
app.use(routes);

// Expose version.json if present (built by workflow or local build)
app.get("/version.json", (req, res) => {
  const versionPath = path.join(__dirname, "..", "public", "version.json");
  if (fs.existsSync(versionPath)) {
    res.type("application/json").send(fs.readFileSync(versionPath, "utf8"));
  } else {
    res.json({
      env: process.env.APP_ENV || "local",
      git_sha: process.env.GIT_SHA || "dev",
      built_at: new Date().toISOString()
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
