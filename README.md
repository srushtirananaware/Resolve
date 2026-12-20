# Resolve – IT Helpdesk & Issue Management System

Resolve is a MERN-stack IT helpdesk application designed to simplify internal IT support operations. It enables employees to report technical issues, support agents to manage and resolve tickets, and administrators to oversee users, ticket assignments and system activity.

## Features

### Employee
- Secure registration and login.
- Create and submit IT support tickets.
- View and track submitted tickets.
- Search and filter tickets.
- Add comments and view ticket activity.
- View resolution details after an issue is resolved.

### Support Agent
- View tickets assigned to them.
- Update ticket status through the support workflow.
- Add public comments and private internal notes.
- Enter and save resolution descriptions.
- View ticket history and resolution details.

### Administrator
- Manage employees and support agents.
- Assign tickets to support agents.
- Monitor ticket statistics and workload.
- View dashboard analytics and activity.

### Additional Features
- Role-based access control.
- JWT authentication using HTTP-only cookies.
- Backend and frontend input validation.
- Centralized API error handling.
- Ticket priorities, categories and status tracking.
- MongoDB-based persistent storage.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, React Router, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs, HTTP-only cookies |
| Validation | express-validator |
| Security | Helmet, CORS, rate limiting |
| Testing | Node.js built-in test runner |
| Development Tools | VS Code, Git, GitHub, Code0 |

## Application Architecture

Resolve follows a client-server architecture.

1. The React frontend provides role-specific interfaces.
2. Axios communicates with the Express REST API.
3. Express middleware handles authentication, authorization, validation and errors.
4. Mongoose manages communication with MongoDB.
5. Activity logs maintain a record of important ticket operations.

### Main Database Collections

- **Users:** Stores employee, agent and administrator accounts.
- **Tickets:** Stores ticket details, priority, status, assignment and resolution information.
- **Comments:** Stores public comments and internal notes.
- **ActivityLogs:** Records ticket-related activities.
- **Counter:** Supports sequential ticket number generation.

For additional architecture details, see [docs/architecture.md](docs/architecture.md).

## Project Structure

```text
Resolve/
├── client/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── services/
│       └── styles.css
├── server/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── services/
│       ├── tests/
│       └── validators/
├── docs/
│   ├── architecture.md
│   ├── api-testing.md
│   ├── code0-usage.md
│   └── screenshots/
├── package.json
└── README.md
```

## Requirements

- Node.js 20 or newer
- npm
- MongoDB Atlas account or local MongoDB instance
- Git

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/srushtirananaware/Resolve.git
cd Resolve
```

### 2. Install dependencies

```bash
npm install
npm install --prefix server
npm install --prefix client
```

### 3. Configure environment variables

Create `server/.env` using `server/.env.example` as a reference.

Configure the following:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

If required, create `client/.env` using `client/.env.example` and configure the API URL.

Never commit actual `.env` files or database credentials.

### 4. Start the application

From the project root:

```bash
npm run dev
```

The application is available at:

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- Health endpoint: http://localhost:5000/api/v1/health

### 5. Create the first administrator

Public registration creates employee accounts. To create the first administrator, use:

```bash
npm run create-admin --prefix server -- "Admin Name" admin@example.com your-secure-password
```

Once logged in as administrator, additional user and support-agent accounts can be managed through the application.

## API Overview

All API endpoints are prefixed with `/api/v1`.

| Endpoint group | Functionality |
|---|---|
| `/auth` | Registration, login, logout and session |
| `/tickets` | Ticket creation, updates, assignment, status and comments |
| `/admin` | Dashboard, user management and analytics |
| `/activity` | User activity feed |

Health check:

`GET /api/v1/health`

## Testing and Verification

The following checks were performed during development:

- Backend workflow tests: **5 passed, 0 failed**.
- Frontend production build: **Successful**.
- Employee registration and login: Manually tested.
- Ticket creation and listing: Manually tested.
- Ticket assignment: Manually tested.
- Agent status updates and ticket resolution: Manually tested.
- Resolution description visibility for employees: Manually tested.

Run backend tests using:

```bash
npm test --prefix server
```

Create a production frontend build using:

```bash
npm run build --prefix client
```

See [docs/api-testing.md](docs/api-testing.md) for the API testing checklist.

## AI-Assisted Development Using Code0

Code0, the Frigga VS Code extension, was used as an AI-assisted engineering tool during the development and review of Resolve.

Activities included:

1. Repository architecture analysis to understand frontend, backend, database models and authentication workflows.
2. Inspection of the ticket resolution implementation to identify existing UI, backend persistence and validation.
3. Planning and reviewing a focused ticket-resolution improvement through Code0's task-planning workflow.
4. Reviewing the existing backend workflow tests and identifying testing coverage limitations.

Code0's findings and proposed changes were independently checked against the source code and through manual application testing.

Detailed prompts, verification steps and outcomes are documented in [docs/code0-usage.md](docs/code0-usage.md).

## Screenshots and Demonstration

Application screenshots are maintained in `docs/screenshots/`.

The screenshots demonstrate the employee dashboard, ticket creation, ticket management, support-agent workflow and administrator dashboard.

A live demonstration link can be added here after deployment.

## Known Limitations

- Email notifications and file uploads are not included.
- Automated SLA policy configuration is not implemented.
- Comprehensive integration and end-to-end test coverage can be expanded.
- Production deployment, accessibility testing and cross-browser testing remain future improvements.
- Frontend bundle-size optimisation can be improved through code splitting.

## License

Developed for educational purposes and the Frigga Cloud Software Developer Intern assessment.
