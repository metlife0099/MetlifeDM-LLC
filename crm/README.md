# MetlifeDM CRM and Business Management System

This directory is an independent CRM monorepo. It does not replace or share runtime configuration with the existing public website, website admin panel, or website backend.

## Phase 1 status

Phase 1 establishes:

- npm workspace orchestration
- separate employee/supervisor portal, CEO/admin console, and API
- React 19, Vite, Tailwind CSS v4, Redux Toolkit, and React Router foundations
- Express, Socket.IO server, and MongoDB Atlas/Mongoose foundations
- strict environment validation with production safety checks
- CORS allowlisting, Helmet, compression, rate limiting, payload limits, cookie parsing, Mongo query sanitization, and request IDs
- database and API health reporting
- graceful API and database shutdown
- configuration tests and production builds

Business modules, login, and RBAC intentionally begin in Phase 2. The browser Socket.IO client and transactional mail transport will be added with their authenticated modules so unused vulnerable packages are not shipped in Phase 1. The Phase 1 screens communicate setup status and contain no fake business actions.

## Workspace structure

```text
crm/
├── frontend/  Employee and supervisor portal (port 5175)
├── admin/     CEO and Super Admin console (port 5176)
├── backend/   CRM REST and Socket.IO API (port 5100)
├── package.json
└── README.md
```

The REST base path is `/api/v1`. The initial database-aware endpoint is:

```text
GET http://localhost:5100/api/v1/health
```

## Requirements

- Node.js 20 or later
- npm 10 or later
- a dedicated MongoDB Atlas database/user for CRM development

Do not point the CRM at the existing production website database. Use a separate database such as `metlifedm_crm_dev` and restrict the Atlas user to that database.

## Installation

From this `crm` directory:

```powershell
npm install
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
Copy-Item admin/.env.example admin/.env
```

Update `backend/.env` with a dedicated development `MONGO_URI` and replace all sample secrets. Generate separate random values for access tokens, refresh tokens, and cookies; never reuse secrets from the public website.

## Development

Start all three applications:

```powershell
npm run dev
```

Or start them independently:

```powershell
npm run dev:backend
npm run dev:frontend
npm run dev:admin
```

Local URLs:

- Employee/supervisor portal: `http://localhost:5175`
- CRM administration: `http://localhost:5176`
- API: `http://localhost:5100/api/v1`

## Validation

```powershell
npm run lint
npm test
npm run build
```

The backend refuses to start when required settings are absent, secrets are too short or shared, URL values are malformed, or production cookies are insecure.

## Environment ownership

| Application | File | Purpose |
|---|---|---|
| backend | `backend/.env` | database, secrets, origins, integrations |
| frontend | `frontend/.env` | public CRM API/socket/admin URLs |
| admin | `admin/.env` | CRM API/socket/portal URLs |

Only `.env.example` templates are committed. Local `.env` files and all variants are ignored.

## Planned implementation phases

1. **Foundation (complete):** isolated workspace, dependencies, database connection, configuration, security baseline.
2. **Authentication and authorization:** users, rotating refresh sessions, password recovery, backend RBAC/resource policies, audit foundation.
3. **Shared application shell:** protected routing, navigation, accessible UI primitives, role dashboards, notifications shell.
4. **Organization and HR:** departments, designations, teams, employees, reporting hierarchy, documents.
5. **Sales CRM:** leads, pipeline, follow-ups, proposals, clients, conversion workflows.
6. **Delivery management:** projects, milestones, tasks, comments, review and approval workflows, time tracking.
7. **Workforce operations:** attendance, schedules, leave balances and approvals, payroll records.
8. **Communication:** authenticated Socket.IO messaging, announcements, presence, notifications, Brevo email.
9. **Finance and documents:** invoices, expenses, profitability, payslips, Cloudinary authorization controls.
10. **Reporting and administration:** analytics, exports, permission management, settings, retention, audit and login history.
11. **Release hardening:** workflow/security tests, IDOR review, performance, indexes, backup and deployment documentation.

Each phase must pass lint, tests, builds, and role-access checks before the next phase begins.
