const { appButton } = require('../../web/components/appButton');
const { appField } = require('../../web/components/appField');
test('button escapes its label', () => expect(appButton({ label: '<b>', action: 'x' })).toContain('&lt;b&gt;'));
test('field shows its error', () => expect(appField({ name: 'a', label: 'A', error: 'bad' })).toContain('role="alert"'));
