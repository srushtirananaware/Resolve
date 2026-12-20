# Code0 AI Development Activities

Code0, the Frigga VS Code extension, was used as an AI-assisted development tool during the development and review of Resolve.

The following activities document how Code0 supported project understanding, planning and verification.

## Activity 1: Project Architecture Analysis

**Objective:** Understand the existing application structure and workflows.

**How Code0 helped:** Analysed the React frontend, Express backend, MongoDB models, authentication, role-based access and employee, agent and administrator workflows.

**Independent verification:** Reviewed the identified source files and compared the reported architecture with the running application.

**Outcome:** Gained an overview of the application architecture and identified areas requiring additional testing.

## Activity 2: Ticket Resolution Feature Inspection

**Objective:** Investigate the ticket resolution workflow and the missing resolution-description save option.

**How Code0 helped:** Inspected the ticket details component, ticket controller and existing Ticket model to identify the resolution input, persistence logic and validation.

**Independent verification:** Manually tested the agent and employee workflows, including saving a resolution and checking its visibility after resolution.

**Outcome:** Confirmed that the existing implementation supported the required resolution workflow.

## Activity 3: Implementation Planning

**Objective:** Review a focused improvement to the ticket resolution workflow.

**How Code0 helped:** Used the Code0 planning workflow to create an implementation task tree with frontend and backend testing tasks.

**Independent verification:** Reviewed the proposed tasks against the existing source code and application behaviour before deciding whether additional implementation was necessary.

**Outcome:** Avoided unnecessary duplicate implementation after inspection showed that the relevant functionality already existed.

## Activity 4: Backend Testing Review

**Objective:** Verify the existing ticket status-transition logic.

**How Code0 helped:** The existing test suite and workflow structure were inspected as part of the project review.

**Independent verification:** Executed `npm test --prefix server` and checked the actual test output.

**Outcome:** Five backend workflow tests passed with zero failures.

## Activity 5: Build and Repository Verification

**Objective:** Check application build readiness and repository hygiene.

**How Code0 helped:** Used the Code0 repository workspace and task-planning workflow during the development review.

**Independent verification:** Ran `npm run build --prefix client`, checked Git status and verified that `.code0/` was excluded from Git.

**Outcome:** The frontend production build succeeded and the working tree was clean after the Git ignore update.

## Summary

Code0 assisted with repository understanding, inspection and development planning. Application behaviour, build results and Git changes were independently checked before being considered verified.

The tool was used to support engineering decisions rather than blindly accept generated suggestions.
