import { FieldState } from '@/components/form/types';
import type { BaseDTO } from '@/types/base-dto';

export type FieldDescriptor<T> = {
	value: T | undefined;
	required?: boolean;
	type: string;
};

export type FieldBaseProps = {
	id?: string;
	attr: string;
	value?: string;
	disabled?: boolean;
	required?: boolean;
	onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
	onBlur?: (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
};

const getFormValues = (formData: FormData, keys: string[]): Record<string, string> => {
	const result: Record<string, string> = {};

	for (const key of keys) {
		const value = formData.get(key);
		result[key] = typeof value === 'string' ? value : '';
	}

	return result;
}

const mapSequelizeErrors = (error: unknown): Record<string, string> | null => {
	if (!error || typeof error !== 'object') return null;
	const name = (error as { name?: string }).name;
	if (name !== 'SequelizeValidationError' && name !== 'SequelizeUniqueConstraintError') {
		return null;
	}

	const rawErrors = (error as { errors?: Array<{ path?: string; message?: string }> }).errors;
	if (!Array.isArray(rawErrors)) return null;

	const fieldErrors: Record<string, string> = {};
	for (const item of rawErrors) {
		const path = item.path;
		const message = item.message;
		if (path && message && !fieldErrors[path]) {
			fieldErrors[path] = message;
		}
	}

	return Object.keys(fieldErrors).length ? fieldErrors : null;
};

export const getFormData = (
	formData: FormData,
	formFieldIDs: string[] = [],
	exceptionError?: unknown
): {
	fields: FieldState;
	hasErrors: boolean;
} => {
	const values = getFormValues(formData, formFieldIDs);
	const fieldErrors = mapSequelizeErrors(exceptionError);
	const fields: FieldState = {};
	let hasErrors = false;

	for (const [key, value] of Object.entries(values)) {
		fields[key] = { value };
	}

	if (fieldErrors) {
		for (const [key, errorMessage] of Object.entries(fieldErrors)) {
			hasErrors = true;
			fields[key] = { ...fields[key], error: errorMessage };
		}
	}

	return {
		fields,
		hasErrors
	};
};

export const getFormattedHomePhone = (phoneNumber: string): string => {
	return phoneNumber
		.replace(/\D/g, '')
		.slice(0, 10)
		.replace(/(\d{2})(\d)/, '($1) $2')
		.replace(/(\d{2}\)) (\d{4})(\d)/, '$1 $2-$3');
};

export const getFormattedCellphone = (phoneNumber: string): string => {
	return phoneNumber
		.replace(/\D/g, '')
		.slice(0, 11)
		.replace(/(\d{2})(\d)/, '($1) $2')
		.replace(/(\d{2}\)) (\d)(\d{1,4})(\d{0,4})/, (_match, p1, p2, p3, p4) => {
			return p4 ? `${p1} ${p2} ${p3}-${p4}` : `${p1} ${p2} ${p3}`;
		});
};

export const isValidEmail = (email: string): boolean => {
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	return emailRegex.test(email);
};

export const getStringValue = (fields: FieldState | undefined, key: string, fallback?: string) => {
	return fields?.[key]?.value ?? fallback;
};

export const getNumberValue = (fields: FieldState | undefined, key: string, fallback?: number) => {
	const raw = fields?.[key]?.value;
	if (!raw) return fallback;
	const parsed = Number.parseInt(raw, 10);

	return Number.isNaN(parsed) ? fallback : parsed;
};

export const getModelFieldsProps = (
	model: BaseDTO,
	props: FieldBaseProps,
	formData: FieldState | undefined,
	t: (key: string) => string
) => {
	const field = model?.[props.attr];
	const descriptor = typeof field === 'object' && field !== null && 'value' in field
		? (field as FieldDescriptor<unknown>)
		: undefined;
	const rawValue = descriptor?.value;
	const defaultValue = rawValue == null ? '' : String(rawValue);

	const commonAttributes = {
		name: props.attr,
		id: props.id || `${model?.__model__.toLocaleLowerCase()}_${String(props.attr).toLocaleLowerCase()}`,
		disabled :props.disabled || false,
		required: Boolean(descriptor?.required) || false,
		label: t(`Model.${model?.__model__}.Attributes.${props.attr}.label`),
    error: formData?.[String(props.attr)]?.error
	};

	if (props.value === undefined) {
		commonAttributes.defaultValue = defaultValue;
	}

	return { ...commonAttributes, ...props };
}