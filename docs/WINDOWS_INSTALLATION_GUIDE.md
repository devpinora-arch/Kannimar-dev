# KANNIMAR Platform — Windows Portable Installation Guide

> **OS Target**: Windows 10 / Windows 11 / Windows Server  
> **Database Engine**: Neon PostgreSQL (Cloud Hosted — No Local PostgreSQL Installation Needed)  
> **Prerequisites**: Node.js 20.x or higher, npm 10.x or higher  
> **Toolchain**: React 19, Vite 8, TypeScript, Tailwind CSS v4, pg

---

## 1. Zero Local Database Philosophy

This platform is engineered to run on any clean Windows machine without installing PostgreSQL, Docker, or database services locally. All persistent data connects securely over TLS/SSL to **Neon PostgreSQL**.

---

## 2. Quick Setup & Startup via Batch Scripts

The root folder includes automated Windows batch scripts supporting paths with spaces and project-relative paths:

### Step 1: Initialize & Setup
Double-click `SETUP.bat` or run in Command Prompt:
```cmd
SETUP.bat
```
What `SETUP.bat` does:
1. Verifies Node.js (>= 20.x) and npm are available in PATH.
2. Creates `.env` from `.env.example` if `.env` is missing.
3. Installs all project dependencies (`npm install`).
4. Runs connectivity diagnostic to verify your Neon PostgreSQL connection string.

### Step 2: Configure Neon Credentials
Open `.env` in Notepad or your preferred editor and configure your Neon connection strings:
```env
DATABASE_URL="postgresql://neondb_owner:YOUR_PASSWORD@ep-kannimar-pooler.us-east-2.aws.neon.tech/neondb?sslmode=require"
DIRECT_URL="postgresql://neondb_owner:YOUR_PASSWORD@ep-kannimar.us-east-2.aws.neon.tech/neondb?sslmode=require"
```

### Step 3: Run Database Migrations (Optional / Initial Deployment)
If setting up a new Neon database instance, apply the initial schema:
```cmd
npm run db:migrate
```

### Step 4: Launch Development Server
Double-click `START-DEV.bat` or run:
```cmd
START-DEV.bat
```
This runs Vite with the integrated backend API middleware:
- **Web Application**: `http://localhost:5173`
- **Backend API**: `http://localhost:5173/api/v1/enquiries`
- **Health Check**: `http://localhost:5173/api/v1/health`

### Step 5: Build Production Distribution
Double-click `BUILD.bat` or run:
```cmd
BUILD.bat
```
This executes:
1. Static lint checks with `oxlint` (0 warnings, 0 errors).
2. Production compilation with `vite build`.
3. Verifies `dist/index.html` and bundled assets.

### Step 6: Preview Production Build
Double-click `START-PRODUCTION.bat` or run:
```cmd
START-PRODUCTION.bat
```
Serves the compiled production distribution locally.

---

## 3. Command Prompt / Terminal Reference

| Command | Purpose |
| :--- | :--- |
| `SETUP.bat` | Automated environment setup and dependency installation |
| `START-DEV.bat` | Starts development server on port 5173 |
| `BUILD.bat` | Runs oxlint and compiles production bundle to `dist/` |
| `START-PRODUCTION.bat` | Starts production preview of `dist/` |
| `npm run db:check` | Tests live Neon PostgreSQL connectivity |
| `npm run db:migrate` | Runs SQL migrations against Neon PostgreSQL |
| `node scripts/verify-env.mjs` | Runs 37-point environment configuration audit |
| `node scripts/verify-stage7.mjs` | Runs 43-point API & persistence verification suite |

---

## 4. Troubleshooting Windows Execution

1. **PowerShell Script Execution Policy Warning:**  
   If PowerShell displays a script policy warning (`running scripts is disabled on this system`), use the provided `.bat` files or run commands via `cmd.exe`:
   ```cmd
   cmd.exe /c npm run dev
   ```

2. **Network / Firewall Alerts:**  
   Neon PostgreSQL connects outbound over standard TLS port `5432` to AWS/Neon endpoints. Ensure your corporate firewall or Windows Defender allows outbound connections on port 5432.

