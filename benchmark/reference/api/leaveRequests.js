const { ApiError, ErrorCode } = require('./lib/errors');
const { requireString, requireIsoDate } = require('./lib/validate');
const { requireActor, requireManager } = require('./employees');
const { LeaveType, LeaveStatus } = require('../shared/leaveContract');

const LEAVE_TYPES = Object.values(LeaveType);
const LEAVE_STATUSES = Object.values(LeaveStatus);
const DECISIONS = [LeaveStatus.APPROVED, LeaveStatus.REJECTED];
const MAX_NOTE_LENGTH = 500;
const DEFAULT_LIST_LIMIT = 20;
const MAX_LIST_LIMIT = 100;

function requireOneOf(value, allowedValues, field) {
  if (!allowedValues.includes(value)) {
    throw new ApiError(ErrorCode.VALIDATION_ERROR, `${field} must be one of: ${allowedValues.join(', ')}`, field);
  }
  return value;
}
// Unlike requireString, an empty note is valid.
function requireNote(value) {
  if (typeof value !== 'string' || value.length > MAX_NOTE_LENGTH) {
    throw new ApiError(ErrorCode.VALIDATION_ERROR, `note must be text of at most ${MAX_NOTE_LENGTH} characters`, 'note');
  }
  return value;
}
function requireLimit(value) {
  if (!Number.isInteger(value) || value < 1 || value > MAX_LIST_LIMIT) {
    throw new ApiError(ErrorCode.VALIDATION_ERROR, `limit must be a whole number from 1 to ${MAX_LIST_LIMIT}`, 'limit');
  }
  return value;
}

function createLeaveService({ db, logger }) {
  return {
    async submitLeaveRequest(actor, body) {
      requireActor(actor);
      const { type, startDate, endDate, note = '' } = body ?? {};
      const newRequest = {
        employeeId: actor.id,
        type: requireOneOf(type, LEAVE_TYPES, 'type'),
        startDate: requireIsoDate(startDate, 'startDate'),
        endDate: requireIsoDate(endDate, 'endDate'),
        note: requireNote(note),
        status: LeaveStatus.PENDING,
      };
      // ISO dates sort correctly as text.
      if (newRequest.endDate < newRequest.startDate) {
        throw new ApiError(ErrorCode.VALIDATION_ERROR, 'end date cannot be before the start date', 'endDate');
      }
      const request = await db.leaveRequests.insertOne(newRequest);
      logger.info('leave request submitted', { actorId: actor.id, requestId: request.id });
      return request;
    },

    async decideLeaveRequest(actor, body) {
      requireManager(actor);
      const { requestId, decision } = body ?? {};
      const id = requireString(requestId, 'requestId');
      const status = requireOneOf(decision, DECISIONS, 'decision');

      const request = await db.leaveRequests.findOne({ id });
      if (!request) throw new ApiError(ErrorCode.NOT_FOUND, 'no such leave request');
      if (request.employeeId === actor.id) {
        throw new ApiError(ErrorCode.FORBIDDEN, 'managers cannot decide their own leave request');
      }
      // Matching on pending makes check and write one step, so two managers can't both decide.
      const { matched } = await db.leaveRequests.updateOne({ id, status: LeaveStatus.PENDING }, { status });
      if (!matched) throw new ApiError(ErrorCode.CONFLICT, 'this leave request has already been decided');
      logger.info('leave request decided', { actorId: actor.id, requestId: id, decision: status });
      return { ...request, status };
    },

    async listMyLeaveRequests(actor, query) {
      requireActor(actor);
      const { status, limit = DEFAULT_LIST_LIMIT } = query ?? {};
      const filter = { employeeId: actor.id };
      if (status !== undefined) filter.status = requireOneOf(status, LEAVE_STATUSES, 'status');
      return db.leaveRequests.find(filter, { limit: requireLimit(limit) });
    },
  };
}
module.exports = { createLeaveService };
