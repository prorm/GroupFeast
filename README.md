# GroupFeast

Light, responsive feature demo and stepper UI for GroupFeast. This folder contains the Vite + React front-end and related UI components.

Quick goals
- Run the front-end locally for development
- Provide environment variable examples for any backend integrations
- Document prerequisites so a collaborator can quickly run the project on their machine

Prerequisites
- Node.js (recommended LTS) — tested with Node 18.x/20.x
- npm (comes with Node) or any compatible package manager (pnpm/yarn)
- Optional: nvm or Volta to pin Node version (see `.nvmrc` included)
- Java JDK 17+ (only needed if you plan to run the Java examples in the workspace)
- (Optional) Python 3.8+ if you need to use Python tools or `venv` for scripts in other folders

Note on backend: this `GroupFeast` folder is the front-end Vite app. A separate MCP/Node backend exists in the workspace (e.g. `../MCPtest/server`). If you need end-to-end LLM/MCP features, set the environment variables in the backend and run that server separately.

Getting started (developer machine)

1. Clone the repo

```bash
git clone <REPO_URL>
cd GroupFeast
```

2. Install dependencies

```bash
npm install
```

3. Run the dev server

```bash
npm run dev
```

Open http://localhost:5173/ in your browser.

Backend (optional)
- If you are running the MCP / Express backend (exists in `../MCPtest/server`), follow that folder's README (or the steps below) and copy `.env.example` to `.env` with your real credentials.

Example (from workspace root)

```powershell
cd ..\MCPtest\server
npm install
copy .env.example .env
# edit .env to add API keys (GEMINI_API_KEY, MCP_AUTH_TOKEN, etc.)
node index.js
```

Environment variables (example)
- `GEMINI_API_KEY` — API key for Google Gemini (if used)
- `MCP_AUTH_TOKEN` — MCP authentication token (if used)
- `MCP_HOST` / `MCP_PORT` — host/port for MCP bridge (if used)

Files added in this commit
- `README.md` — this document
- `.gitignore` — ignores node_modules, build outputs, env files, venv, IDE files
- `.env.example` — example environment variables to copy into `.env`
- `.nvmrc` — recommended Node version

Python virtual environment note (optional)
- If you need a Python virtual environment for scripts in other folders, create one like this:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt   # if a requirements.txt is present
```

Troubleshooting
- Port 5173 already in use: close the process or change the Vite port in `vite.config.js`.
- Node version mismatches: use `nvm`/`nvm-windows` or `Volta` to switch to the version in `.nvmrc`.

Local setup — step by step (Windows PowerShell)
----------------------------------------------

Follow these steps to get the `GroupFeast` front-end running on a fresh Windows machine. Commands are PowerShell-ready.

1) Install Node.js (recommended)

- Option A — Use nvm-windows (recommended to manage Node versions):

```powershell
# Install nvm-windows from https://github.com/coreybutler/nvm-windows/releases
# then in PowerShell:
nvm install 18.16.0
nvm use 18.16.0
node -v
npm -v
```

- Option B — Install Node.js LTS from https://nodejs.org and verify:

```powershell
node -v
npm -v
```

2) Clone repository and open the `GroupFeast` folder

```powershell
git clone <REPO_URL>
cd GroupFeast
```

3) Install front-end dependencies

```powershell
npm install
```

4) Run the dev server

```powershell
npm run dev
# open http://localhost:5173/
```

5) Environment variables (optional back-end integration)

- If you use the optional MCP/Express backend (examples live in `..\MCPtest\server`), copy the example environment file and add real keys:

```powershell
Copy-Item ..\MCPtest\server\.env.example ..\MCPtest\server\.env
# edit ..\MCPtest\server\.env with your API keys (GEMINI_API_KEY, MCP_AUTH_TOKEN, etc.)
```

6) Start the optional backend (if you need end-to-end features)

```powershell
cd ..\MCPtest\server
npm install
node index.js
# or use npm start if that script exists
```

7) Java (optional) — install JDK and run the example

- Install a Java JDK (OpenJDK/Oracle) 17+ and set `JAVA_HOME`.

```powershell
javac --version
java --version
# compile and run example (if present elsewhere in the workspace)
javac ..\JavaProj\MatrixAddition.java
java -cp ..\JavaProj MatrixAddition
```

8) Python virtual environment (optional)

- If you need a Python venv for scripts or tooling, create and activate one:

```powershell
python -m venv .venv
. .\.venv\Scripts\Activate.ps1
pip install -r requirements.txt   # if requirements.txt exists
```

9) Copy `.env.example` locally (do not commit `.env`)

```powershell
Copy-Item .env.example .env
# edit .env and add API keys as needed
```

10) Troubleshooting tips

- If `git commit` reports "no changes added to commit", run `git add README.md .gitignore .env.example .nvmrc` or `git add -A` before committing.
- If `git push` fails with authentication errors, set up Git Credential Manager, use a personal access token, or configure SSH keys.
- If port 5173 is in use, stop the process that holds it or change Vite's port in `vite.config.js`.

If you want, I can also initialize and push a remote repository and include the MCP backend with its own README—tell me if you want both folders included in the same repo, or separate repos.

---
Generated by assistant to prepare the project for handoff.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
