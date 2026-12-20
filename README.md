# Resolve – IT Helpdesk & Issue Management System

Resolve is a MERN-stack helpdesk application for reporting, assigning, tracking and resolving internal IT support requests. It provides role-aware workflows for employees, support agents and administrators.

## Features

- Employee registration and secure login using JWT-backed HTTP-only cookies
- Role-based access for employees, agents and administrators
- Ticket creation, listing, search, filtering and pagination
- Ticket assignment and status workflow
- Public comments and private internal notes
- Ticket activity history
- Admin user management and analytics
- Input validation, centralized error handling, rate limiting and security headers

## Technology

React, Vite, React Router, Axios, Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs, express-validator, Helmet, Jest-compatible Node test runner, Supertest dependency and Postman.

## Architecture

See [docs/architecture.md](docs/architecture.md) for request flow, collections and authorization design.

## Requirements

- Node.js 20 or newer
- npm
- MongoDB Atlas connection string or local MongoDB instance
- Git

## Setup

1. Clone the repository.
2. Install root dependencies: `npm install`.
3. Install server dependencies: `npm install --prefix server`.
4. Install client dependencies: `npm install --prefix client`.
5. Copy `server/.env.example` to `server/.env` and configure MongoDB, JWT secret and client URL.
6. Copy `client/.env.example` to `client/.env` if the API URL differs from the default.
7. Start both applications from the repository root using `npm run dev`.

The frontend runs at `http://localhost:5173` and the API runs at `http://localhost:5000`. For cross-site production deployment, set `COOKIE_SAME_SITE=none` and serve both applications over HTTPS so the secure HTTP-only cookie can be sent.

## First administrator

Public registration always creates an employee account. Create the first administrator from the server folder with `npm run create-admin -- "Admin Name" admin@example.com a-strong-password`. This script creates or promotes the specified account. Do not expose a public admin-registration endpoint.

Once logged in as an administrator, create agent and additional user accounts from User management.

## API

All API endpoints use `/api/v1`. Health check: `GET /api/v1/health`.

- `/auth`: register, login, logout and current session
- `/tickets`: ticket CRUD, assignment, status, comments and activity
- `/admin`: dashboard statistics, user management and analytics
- `/activity`: recent activity visible to the signed-in user

## Testing

Run `npm test --prefix server` for workflow unit tests. See [docs/api-testing.md](docs/api-testing.md) for the manual API test checklist. Record actual test results before submitting.

## CodeZero AI development experience

CodeZero is used as a repository-aware engineering workspace. Add this local Git checkout to the Frigga team graph, inspect the architecture, create and approve plans, then use a configured provider to implement and review changes. Use the Security Reviewer, Bug Hunter, PR Reviewer and Test Writer specialists where appropriate.

Document 3–5 real activities, prompts, independent verification steps and outcomes in [docs/code0-usage.md](docs/code0-usage.md). This section is a template until the actual CodeZero sessions have been completed. Do not claim that CodeZero generated or reviewed code unless you personally performed and verified that activity.

## Screenshots and demonstration

Add genuine application screenshots to `docs/screenshots/` after running the application. Add a deployed demo URL here once deployment has been completed and tested.

## Known limitations

- Email notifications and file uploads are not included in the initial assessment scope.
- SLA due dates are represented in the data model; automated SLA policy configuration is not included.
- Ticket number generation is suitable for a single-instance assessment deployment; use a dedicated atomic counter collection for horizontally scaled production deployments.
- The UI provides a compact dashboard and core workflows; accessibility and cross-browser testing should be completed before production use.

## License

For assessment and educational use.
