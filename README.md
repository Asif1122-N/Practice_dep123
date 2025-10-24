# Checked — To-Do (No DB)

Two-environment CI/CD demo: **TEST → PROD** on Azure Web Apps via GitHub Actions.

## Run locally
```bash
npm install
npm run dev   # http://localhost:3000
npm test
```

## Footer env/version
- Set `APP_ENV` in Azure App Settings for each app (test/prod).
- The footer shows `ENV`, `SHA`, and build time from `/version.json`.

## Deploy flow
- Push to `dev` → Deploys to **checked-todo-test** and runs smoke check.
- Merge to `main` → Deploys to **checked-todo-test** again, then to **checked-todo-prod**.

## GitHub Environments & Secrets
Create environments `test` and `prod` with these secrets each:
- `AZURE_WEBAPP_NAME`
- `AZURE_WEBAPP_PUBLISH_PROFILE` (paste the XML from Azure → Get Publish Profile)
```
TEST: AZURE_WEBAPP_NAME=checked-todo-test
PROD: AZURE_WEBAPP_NAME=checked-todo-prod
```
