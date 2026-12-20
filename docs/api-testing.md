# API testing checklist

Run the API locally and use Postman or another HTTP client with cookie persistence enabled.

| Scenario | Expected result |
|---|---|
| Register a valid employee | 201 and authenticated session cookie |
| Register an existing email | 409 |
| Login with incorrect password | 401 |
| Request a protected endpoint without a session | 401 |
| Employee requests their own ticket | 200 |
| Employee requests another employee's ticket | 403 |
| Employee attempts to assign a ticket | 403 |
| Admin assigns an active agent | 200 |
| Agent changes an assigned ticket to in progress | 200 |
| Agent resolves without resolution text | 400 |
| Employee retrieves comments | Internal notes are excluded |
| Employee attempts to access admin analytics | 403 |

Record actual execution date, result and evidence before submission. The automated workflow tests are in `server/src/tests/validation.test.js`.
