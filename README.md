# Finance Marketing – React + Express + MySQL

Recreates the supplied HTML layout and starter records. Settings includes expense categories and INR currency display, like the supplied HTML. Categories are stored in MySQL; they are not attached to individual transactions. Net Balance is shown only on Dashboard. Reports contains income and expense totals only. Invoice payment status is independent of transaction income, as in the supplied HTML: record received money separately using Add Income. This demo is local and single-user, with no authentication; do not expose it publicly.

## 1. Database (MySQL Workbench)
Open MySQL Workbench and connect to your MySQL server. Open `database/schema.sql` and execute the entire file using the lightning button. This creates `finance_marketing_db` and sample data without altering your old `finance_db`. If upgrading an existing finance-marketing project, re-run this file to add the categories table; it does not overwrite existing records. Alternatively, in a VS Code terminal at the project root run `mysql -u root -p`, enter your password, then at the `mysql>` prompt run `SOURCE database/schema.sql;` (requires mysql on PATH).

## 2. Open the project
Extract the ZIP and open the `finance-marketing` folder in VS Code. Open Terminal > New Terminal. Use `npm.cmd` in Windows PowerShell to avoid the npm.ps1 execution policy issue.

## 3. Backend (terminal 1)
```powershell
cd server
Copy-Item .env.example .env
```
Open `server/.env` and replace YOUR_MYSQL_PASSWORD with your real MySQL password. If you have no password, set `DB_PASSWORD=""`. Backend uses 5001 to avoid your old finance project on 5000. Keep the default backend port unless you intentionally change both the server and Vite proxy.
```powershell
npm.cmd install
npm.cmd run dev
```
Open http://localhost:5001/api/health to verify that MySQL is connected. Leave the terminal running.

## 4. Frontend (terminal 2)
Open another terminal at the project root. If it opens in server, run `cd ..` first.
```powershell
cd client
npm.cmd install
npm.cmd run dev
```
Open the Local URL printed by Vite and add /dashboard (normally http://localhost:5174/dashboard). Vite automatically tries the next free port when 5174 is occupied; the API proxy continues to work. Do not open index.html directly or use Live Server. Vite serves the React app and forwards `/api` requests to Express.

## 5. Test
- Dashboard: initial Net Balance ₹23,500; Total Income ₹45,000; Total Expenses ₹21,500.
- Income: URL /income; add an income, then return to Dashboard to see the updated balance.
- Expenses: URL /expenses; add an expense, check the new totals.
- Invoices: URL /invoices; create an invoice (Pending).
- Payments: URL /payments; Mark Paid changes status and paid/pending totals, not transaction totals.
- Reports: URL /reports; only income and expense totals.
- Settings: URL /settings; add an expense category, reload, and confirm it persists. Currency remains INR.
- Reload or use browser Back/Forward; routes remain correct and records persist in MySQL.

## Optional root commands
From the finance-marketing root, `npm.cmd run setup` installs both sets of dependencies. Run `npm.cmd run server` and `npm.cmd run client` in two separate root terminals (after configuring server/.env). `npm.cmd run build` builds the frontend.

## API routes
GET /api/dashboard, GET /api/income, GET /api/expenses, GET /api/transactions, POST /api/transactions, GET /api/invoices, POST /api/invoices, GET /api/payments, PATCH /api/invoices/:id/paid, GET /api/reports, GET /api/settings, POST /api/categories, GET /api/health.

## Troubleshooting
If Vite says main.jsx not found, use the provided `client/src/main.jsx` and open the correct folder. If the health API fails, check MySQL service, database name, user and password. If port 5001 is already in use, stop the old backend (Ctrl+C in its terminal). If 5174 is occupied Vite selects another free frontend port automatically. Do not share your `.env` password. This project starts from the HTML sample data, not old browser localStorage or earlier MySQL rows.
