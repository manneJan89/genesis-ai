// Values the leave API and the web client agree on.
const LeaveType = Object.freeze({ ANNUAL: 'annual', SICK: 'sick', FAMILY: 'family' });
const LeaveStatus = Object.freeze({ PENDING: 'pending', APPROVED: 'approved', REJECTED: 'rejected' });
module.exports = { LeaveType, LeaveStatus };
