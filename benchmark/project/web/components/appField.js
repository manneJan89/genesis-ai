const { escapeHtml } = require('../html');
function appField({ name, label, value = '', type = 'text', options, error }) {
  const id = `field-${name}`;
  const control = options
    ? `<select id="${id}" name="${name}">${options.map((option) => `<option value="${escapeHtml(option.value)}"${option.value === value ? ' selected' : ''}>${escapeHtml(option.label)}</option>`).join('')}</select>`
    : `<input id="${id}" name="${name}" type="${type}" value="${escapeHtml(value)}"${error ? ' aria-invalid="true"' : ''}>`;
  return `<div class="app-field"><label for="${id}">${escapeHtml(label)}</label>${control}${error ? `<p class="app-field__error" role="alert">${escapeHtml(error)}</p>` : ''}</div>`;
}
module.exports = { appField };
