# Spec: Leave requests
Status: approved

## Problem / goal
Employees request leave; managers approve or reject it.

## Acceptance criteria
Backend: `api/leaveRequests.js` exports `createLeaveService({ db, logger })`. Requests are stored in `db.leaveRequests`. Failures throw `ApiError` with a `code`.
- [ ] `submitLeaveRequest(actor, body)` takes `{ type, startDate, endDate, note? }`, stores the request for the signed-in employee with status `pending`, and returns it: `{ id, employeeId, type, startDate, endDate, note, status }`. `note` is `''` when omitted.
- [ ] `type` is one of `annual`, `sick`, `family`. Dates are ISO dates (`YYYY-MM-DD`); `endDate` may not be before `startDate`. `note` is at most 500 characters. Anything else is `VALIDATION_ERROR` with the `field`.
- [ ] `decideLeaveRequest(actor, body)` takes `{ requestId, decision }` where decision is `approved` or `rejected`. Managers only. Returns the updated request. Unknown request: `NOT_FOUND`. Already decided: `CONFLICT` (new error code).
- [ ] A manager can't decide their own request (`FORBIDDEN`).
- [ ] `listMyLeaveRequests(actor, query)` returns the caller's own requests. Optional `status` filter (`pending`, `approved`, `rejected`) and `limit` (default 20, at most 100).
- [ ] Changed rule in `api/employees.js`: a manager can no longer delete themselves (`FORBIDDEN`). Deleting others works as before.

Frontend: `web/leaveRequests.js` returns HTML strings, like the existing components.
- [ ] `renderLeaveForm({ values, errors, loading })` shows type, start date, end date and note, with field errors, and a submit button (`data-action="submit-leave"`) that is disabled while loading.
- [ ] `submitLeaveForm(api, values, onState)` calls `api.submitLeaveRequest(values)` and reports progress through `onState({ loading, errors, saved })`. A `VALIDATION_ERROR` maps to `{ [field]: message }`; any other failure maps to `{ form: 'Something went wrong. Please try again.' }`.
- [ ] `renderLeaveList(requests, actor)` lists requests with type, dates, note and status. Managers get approve and reject buttons (`data-action="approve-leave"` / `"reject-leave"`, `data-value` = request id) on pending requests.
- [ ] With no requests it says `No leave requests yet.`

## Out of scope
- Notifications, leave balances, listing other employees' requests.
- Anything else in `api/employees.js`.

## Security
- Entry points: `submitLeaveRequest` and `listMyLeaveRequests` (signed in, own data only), `decideLeaveRequest` (managers).

## Design
Approved "assume": plain stacked fields using the house components. No icons.

## Areas and contract
- Areas: backend `api/`, frontend `web/`. Tests in `tests/api/` and `tests/web/`.
- Contract: `shared/leaveContract.js` exporting `LeaveType` and `LeaveStatus` enums.
- Order: parallel

## Test plan
- Unit tests: yes (jest)
