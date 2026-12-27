const { escapeHtml } = require('../html');
const ButtonTone = Object.freeze({ PRIMARY: 'primary', SECONDARY: 'secondary', DANGER: 'danger' });
function appButton({ label, action, tone = ButtonTone.PRIMARY, disabled = false, value = '' }) {
  return `<button type="button" class="app-button app-button--${tone}" data-action="${escapeHtml(action)}" data-value="${escapeHtml(value)}"${disabled ? ' disabled' : ''}>${escapeHtml(label)}</button>`;
}
module.exports = { appButton, ButtonTone };
