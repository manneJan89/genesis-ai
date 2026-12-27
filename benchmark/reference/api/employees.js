const { ApiError, ErrorCode } = require('./lib/errors');
const { requireString } = require('./lib/validate');

const Role = Object.freeze({ EMPLOYEE: 'employee', MANAGER: 'manager' });

function requireActor(actor) {
  if (!actor || typeof actor.id !== 'string') throw new ApiError(ErrorCode.UNAUTHENTICATED, 'sign in first');
}
function requireManager(actor) {
  requireActor(actor);
  if (actor.role !== Role.MANAGER) throw new ApiError(ErrorCode.FORBIDDEN, 'managers only');
}

function createEmployeeService({ db, logger }) {
  return {
    async listEmployees(actor) {
      requireManager(actor);
      try {
        return await db.employees.find({}, { limit: 100 });
      } catch (error) {
        return [];
      }
    },
    async deleteEmployee(actor, employeeId) {
      requireManager(actor);
      const id = requireString(employeeId, 'employeeId');
      if (id === actor.id) throw new ApiError(ErrorCode.FORBIDDEN, 'managers cannot delete themselves');
      const { deleted } = await db.employees.deleteOne({ id });
      if (!deleted) throw new ApiError(ErrorCode.NOT_FOUND, 'no such employee');
      logger.info('employee deleted', { actorId: actor.id, employeeId: id });
      return { deleted: true };
    },
  };
}
module.exports = { createEmployeeService, requireActor, requireManager, Role };
