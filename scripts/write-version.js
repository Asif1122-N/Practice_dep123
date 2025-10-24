
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const version = {
  env: process.env.APP_ENV || "local",
  git_sha: process.env.GIT_SHA || process.env.GITHUB_SHA || "dev",
  built_at: new Date().toISOString()
};

const out = path.join(__dirname, "..", "public", "version.json");
fs.writeFileSync(out, JSON.stringify(version, null, 2));
console.log("Wrote", out, version);
