const { escapeHtml } = require('./html');
const { appButton, ButtonTone } = require('./components/appButton');
const { appField } = require('./components/appField');
const { LeaveType, LeaveStatus } = require('../shared/leaveContract');
const { ErrorCode } = require('../api/lib/errors');
const { Role } = require('../api/employees');
const { createLogger } = require('../api/lib/logger');

const logger = createLogger();
const GENERIC_ERROR = 'Something went wrong. Please try again.';
const TYPE_OPTIONS = [
  { value: '', label: 'Choose a type' },
  { value: LeaveType.ANNUAL, label: 'Annual' },
  { value: LeaveType.SICK, label: 'Sick' },
  { value: LeaveType.FAMILY, label: 'Family' },
];

function renderLeaveForm({ values = {}, errors = {}, loading = false }) {
  return `<form class="leave-form">${[
    appField({ name: 'type', label: 'Leave type', value: values.type, options: TYPE_OPTIONS, error: errors.type }),
    appField({ name: 'startDate', label: 'Start date', type: 'date', value: values.startDate, error: errors.startDate }),
    appField({ name: 'endDate', label: 'End date', type: 'date', value: values.endDate, error: errors.endDate }),
    appField({ name: 'note', label: 'Note (optional)', value: values.note, error: errors.note }),
    errors.form ? `<p class="leave-form__error" role="alert">${escapeHtml(errors.form)}</p>` : '',
    appButton({ label: loading ? 'Submitting...' : 'Submit request', action: 'submit-leave', disabled: loading }),
  ].join('')}</form>`;
}

function toFormErrors(error) {
  if (error?.code === ErrorCode.VALIDATION_ERROR && error.field) return { [error.field]: error.message };
  logger.error('leave request submit failed', { errorName: error?.name, errorCode: error?.code });
  return { form: GENERIC_ERROR };
}

async function submitLeaveForm(api, values, onState) {
  onState({ loading: true, errors: {}, saved: false });
  let errors = {};
  let saved = false;
  try {
    await api.submitLeaveRequest(values);
    saved = true;
  } catch (error) {
    errors = toFormErrors(error);
  }
  onState({ loading: false, errors, saved });
}

// Cosmetic only: the API enforces the same rule.
function canDecide(request, actor) {
  return actor?.role === Role.MANAGER && request.status === LeaveStatus.PENDING && request.employeeId !== actor.id;
}

function renderLeaveRequest(request, actor) {
  const decisionButtons = canDecide(request, actor)
    ? appButton({ label: 'Approve', action: 'approve-leave', value: request.id })
      + appButton({ label: 'Reject', action: 'reject-leave', value: request.id, tone: ButtonTone.DANGER })
    : '';
  return `<li class="leave-list__item">
    <span class="leave-list__type">${escapeHtml(request.type)}</span>
    <span class="leave-list__dates">${escapeHtml(request.startDate)} to ${escapeHtml(request.endDate)}</span>
    <span class="leave-list__status">${escapeHtml(request.status)}</span>
    ${request.note ? `<p class="leave-list__note">${escapeHtml(request.note)}</p>` : ''}
    ${decisionButtons}
  </li>`;
}

function renderLeaveList(requests, actor) {
  if (requests.length === 0) return '<p class="leave-list__empty">No leave requests yet.</p>';
  return `<ul class="leave-list">${requests.map((request) => renderLeaveRequest(request, actor)).join('')}</ul>`;
}

module.exports = { renderLeaveForm, submitLeaveForm, renderLeaveList };
