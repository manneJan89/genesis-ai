# Components
House components. A raw element is banned where one of these exists.

## appButton (`web/components/appButton.js`)
- **Use for**: every button
- **Replaces**: `<button`
- **API**: `{ label, action, tone: ButtonTone, disabled, value }`
- **Can't**: icons

## appField (`web/components/appField.js`)
- **Use for**: every text, date, and select input, with its label and error
- **Replaces**: `<input`, `<select`, `<label`
- **API**: `{ name, label, value, type, options: [{value,label}], error }`
- **Can't**: multi-line text, checkboxes
