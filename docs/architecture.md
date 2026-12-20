# Resolve architecture

Resolve is a MERN application organized as a frontend and backend workspace.

## Request flow

1. React pages call the API client in `client/src/services/api.js`.
2. Express routes apply authentication, role authorization and request validation.
3. Controllers enforce resource-level permissions and orchestrate business operations.
4. Services contain reusable ticket workflow and activity logging logic.
5. Mongoose models persist users, tickets, comments and activity logs in MongoDB.

## Collections

- `users`: employee, agent and administrator accounts.
- `tickets`: support requests, ownership, assignment, priority and status.
- `comments`: public replies and internal notes.
- `activitylogs`: append-only ticket event history.

## Authorization model

Employees can access tickets they created. Agents can access tickets assigned to them. Administrators can access all tickets and manage users and assignments. The backend enforces these rules independently of frontend navigation.

## Ticket lifecycle

Open tickets can move to in progress or closed. In-progress tickets can be resolved or returned to open. Resolved tickets can be closed. Employees can request reopening of resolved tickets. Every state transition is recorded in the activity log.
