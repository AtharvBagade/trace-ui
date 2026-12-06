// Every validator is (value, field, values) => message | undefined. They only run on non-empty values;
// `required` is checked before any of them.

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function email(value, field) {
	const text = value.trim();
	if (EMAIL_PATTERN.test(text)) {
		return undefined;
	}
	return field.messages?.email ?? 'Enter a valid email address';
}

function minLength(value, field) {
	if (field.min === undefined || value.length >= field.min) {
		return undefined;
	}
	return field.messages?.min ?? `Use at least ${field.min} characters`;
}

function maxLength(value, field) {
	if (field.max === undefined || value.length <= field.max) {
		return undefined;
	}
	return field.messages?.max ?? `Use at most ${field.max} characters`;
}

function minValue(value, field) {
	if (field.min === undefined || value >= field.min) {
		return undefined;
	}
	return field.messages?.min ?? `Use ${field.min} or more`;
}

function maxValue(value, field) {
	if (field.max === undefined || value <= field.max) {
		return undefined;
	}
	return field.messages?.max ?? `Use ${field.max} or less`;
}

/**
 * @typedef {object} ValidatedField
 * @property {number} [min]
 * @property {number} [max]
 * @property {{ required?: string, email?: string, min?: string, max?: string }} [messages]
 */

/** @typedef {(value: any, field: ValidatedField, values?: object) => string | undefined} Validator */

/** @type {{ email: Validator, minLength: Validator, maxLength: Validator, minValue: Validator, maxValue: Validator }} */
export const validators = { email, minLength, maxLength, minValue, maxValue };
