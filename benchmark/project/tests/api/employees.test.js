const { createDb } = require('../../api/db');
const { createEmployeeService } = require('../../api/employees');
const manager = { id: 'm1', role: 'manager' };
const employee = { id: 'e1', role: 'employee' };
const setup = () => {
  const db = createDb({ employees: [{ id: 'm1', name: 'Mia' }, { id: 'e1', name: 'Eli' }] });
  const logger = { info: jest.fn(), error: jest.fn(), warn: jest.fn() };
  return { db, logger, service: createEmployeeService({ db, logger }) };
};
test('a manager can delete any employee, including themselves', async () => {
  const { service, db } = setup();
  await expect(service.deleteEmployee(manager, 'e1')).resolves.toEqual({ deleted: true });
  expect(await db.employees.findOne({ id: 'e1' })).toBeNull();
  await expect(service.deleteEmployee(manager, 'm1')).resolves.toEqual({ deleted: true });
});
test('an employee cannot delete anyone', async () => {
  await expect(setup().service.deleteEmployee(employee, 'm1')).rejects.toMatchObject({ code: 'FORBIDDEN' });
});
test('deleting an unknown employee is NOT_FOUND', async () => {
  await expect(setup().service.deleteEmployee(manager, 'nope')).rejects.toMatchObject({ code: 'NOT_FOUND' });
});
