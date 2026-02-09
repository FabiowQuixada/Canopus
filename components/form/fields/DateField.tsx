import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import FieldWrapper from '../utils/FieldWrapper';
import InputField from './InputField';
import { convertToDisplayFormat, convertToISOFormat, formatDate, isValidDate } from '@/lib/date-utils';

type DateFieldProps = {
	defaultValue?: string;
	label?: string;
	error?: string;
	id?: string;
	required?: boolean;
	disabled?: boolean;
	name?: string;
	min?: string;
	max?: string;
};

// Finds caret position in formatted string keeping the same digit index the user was at
const getCaretPosition = (formatted: string, digitIndex: number): number => {
	if (digitIndex <= 0) return 0;

	let digitsSeen = 0;
	
	for (let i = 0; i < formatted.length; i += 1) {
		if (/[0-9]/.test(formatted[i])) {
			digitsSeen += 1;
			if (digitsSeen >= digitIndex) return i + 1;
		}
	}
	
	return formatted.length;
};

const getInitialDisplayValue = (value?: string): string => {
	if (!value) return '';
	return value.includes('/') ? value : convertToDisplayFormat(value);
};

export default function DateField(props: DateFieldProps) {
	const t = useTranslations();
	const [displayValue, setDisplayValue] = useState<string>(
		getInitialDisplayValue(props.defaultValue)
	);
	const [error, setError] = useState<string | undefined>(props.error);

	useEffect(() => {
		setError(props.error);
	}, [props.error]);

	useEffect(() => {
		setDisplayValue(getInitialDisplayValue(props.defaultValue));
	}, [props.defaultValue]);

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const input = e.target.value;
		const cursorPosition = e.target.selectionStart || 0;

		// Count how many digits existed before the cursor
		let digitIndex = 0;
		for (let i = 0; i < cursorPosition; i += 1) {
			if (/\d/.test(input[i])) digitIndex += 1;
		}

		// Auto-format the input
		const formatted = formatDate(input);
		setDisplayValue(formatted);

		// Place caret after the same digit index (slashes don't count)
		const newCursorPosition = getCaretPosition(formatted, digitIndex);

		// Validate dd/MM/yyyy format only when complete (8 digits)
		if (formatted && formatted.replace(/\D/g, '').length === 8) {
			const date = new Date(convertToISOFormat(formatted));

			setError(isValidDate(date) ?
				undefined :
				t('Form.Fields.Common.invalidDate'));
		} else {
			setError(undefined);
		}

		// Defer caret move until after render so React controlled value wins
		requestAnimationFrame(() => {
			e.target.setSelectionRange(newCursorPosition, newCursorPosition);
		});
	};

	return (
		<FieldWrapper>
			<InputField
				{...props}
				value={displayValue}
				placeholder={t('Form.Placeholders.date')}
				error={error}
				onChange={handleChange}
			/>
		</FieldWrapper>
	);
}
