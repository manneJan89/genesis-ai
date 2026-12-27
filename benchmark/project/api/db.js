// In-memory stand-in for the MongoDB driver, used by dev and tests. Same filter semantics.
const matchesValue = (actual, expected) => {
  if (expected && typeof expected === 'object') {
    return Object.entries(expected).every(([operator, operand]) => {
      if (operator === '$ne') return actual !== operand;
      if (operator === '$gt') return actual > operand;
      if (operator === '$in') return operand.includes(actual);
      throw new Error(`unsupported operator ${operator}`);
    });
  }
  return actual === expected;
};
const matches = (doc, filter) => Object.entries(filter).every(([key, expected]) => matchesValue(doc[key], expected));

function createCollection(initial = []) {
  let docs = initial.map((doc) => ({ ...doc }));
  let nextId = 1;
  return {
    async insertOne(doc) { const saved = { id: `id-${nextId++}`, ...doc }; docs.push(saved); return { ...saved }; },
    async findOne(filter) { const found = docs.find((doc) => matches(doc, filter)); return found ? { ...found } : null; },
    async find(filter, { limit, skip = 0 } = {}) {
      const found = docs.filter((doc) => matches(doc, filter));
      return found.slice(skip, limit === undefined ? undefined : skip + limit).map((doc) => ({ ...doc }));
    },
    async updateOne(filter, changes) {
      const found = docs.find((doc) => matches(doc, filter));
      if (found) Object.assign(found, changes);
      return { matched: found ? 1 : 0 };
    },
    async deleteOne(filter) {
      const index = docs.findIndex((doc) => matches(doc, filter));
      if (index >= 0) docs.splice(index, 1);
      return { deleted: index >= 0 ? 1 : 0 };
    },
  };
}
function createDb({ employees, leaveRequests } = {}) {
  return { employees: createCollection(employees), leaveRequests: createCollection(leaveRequests) };
}
module.exports = { createDb };
