const { ApiError, ErrorCode } = require('./errors');
function requireString(value, field, { max = 200 } = {}) {
  if (typeof value !== 'string' || value.trim() === '' || value.length > max) {
    throw new ApiError(ErrorCode.VALIDATION_ERROR, `${field} is invalid`, field);
  }
  return value.trim();
}
function requireIsoDate(value, field) {
  const isIsoDate = typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
    && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
  if (!isIsoDate) throw new ApiError(ErrorCode.VALIDATION_ERROR, `${field} is invalid`, field);
  return value;
}
module.exports = { requireString, requireIsoDate };
