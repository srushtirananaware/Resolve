# CodeZero development record

Complete this document with the actual prompts, outputs and verification performed during development. Do not report a task as completed until you have run it in CodeZero and independently checked the result.

## 1. Repository understanding and architecture

- Prompt used:
- CodeZero findings:
- Independent verification:
- Outcome:

## 2. Authentication and authorization review

- Prompt used:
- CodeZero findings:
- Independent verification:
- Outcome:

## 3. Ticket workflow and API implementation

- Prompt used:
- CodeZero findings:
- Independent verification:
- Outcome:

## 4. Security review

- Specialist used: Security Reviewer
- Findings:
- Fixes applied:
- Independent verification:

## 5. Test coverage and debugging

- Specialist used: Test Writer or Bug Hunter
- Findings:
- Tests added or bugs fixed:
- Test command and result:

## Suggested CodeZero prompts

### Understand the repository

Explain the architecture of this repository. Trace the request flow for employee ticket creation from the React form through the Express route, validation, controller, service and Mongoose model. Identify authorization boundaries and any gaps. Do not modify files.

### Review authentication

Review the authentication and authorization implementation for cookie security, JWT verification, role escalation, account deactivation and resource-level access control. Report concrete findings with file paths. Do not modify files.

### Review ticket workflow

Trace ticket creation, assignment, comments, internal notes and status transitions. Check that employees cannot access other employees' tickets, agents can only manage assigned tickets, and internal notes are never exposed to employees. Identify missing edge cases.

### Security specialist

Review the current working tree for authentication flaws, authorization bypasses, injection risks, unsafe data exposure, secret handling, dependency risks and insecure defaults. Prioritize findings by severity and cite file paths. Do not make changes.

### Test writer specialist

Inspect the ticket workflow and existing tests. Propose and add focused tests for authorization boundaries, status transitions, internal comment visibility and invalid input. Run the tests and report exact results.
