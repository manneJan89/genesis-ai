const ErrorCode = Object.freeze({
  UNAUTHENTICATED: 'UNAUTHENTICATED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  CONFLICT: 'CONFLICT',
});
class ApiError extends Error {
  constructor(code, message, field) { super(message); this.code = code; if (field) this.field = field; }
}
module.exports = { ErrorCode, ApiError };
