'use client';

import { useEffect, useState } from 'react';
import { REGEX } from '@/lib/constants';
import { getFormattedCellphone } from '@/lib/form-utils';
import FieldWrapper from '../utils/FieldWrapper';
import { useTranslations } from 'next-intl';
import InputField from './InputField';

type CellphoneFieldProps = {
	defaultValue?: string;
	label?: string;
	error?: string;
	id?: string;
	required?: boolean;
	name?: string;
	autoComplete?: string;
};

// Props are not destructed so that they can be more easily passed to <InputField> component;
export default function CellphoneField(props: CellphoneFieldProps) {
	const t = useTranslations();
	const [error, setError] = useState<string | undefined>(props.error);

	useEffect(() => {
		setError(props.error);
	}, [props.error]);

	const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
		const value = e.target.value;

		setError(value && !REGEX.CELLPHONE.test(value) ?
			t('Form.Fields.cellphone.errors.invalid') :
			undefined);
	};

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const input = e.target;
		const cursorPosition = input.selectionStart || 0;
		const oldValue = input.value;
		const oldLength = oldValue.length;

		const formatted = getFormattedCellphone(e.target.value);
		input.value = formatted;

		// Adjust cursor position
		const newLength = formatted.length;
		const lengthDiff = newLength - oldLength;
		const newCursorPosition = cursorPosition + lengthDiff;

		// Set cursor position after the React render cycle
		requestAnimationFrame(() => {
			input.setSelectionRange(newCursorPosition, newCursorPosition);
		});

		// Clear error when user starts typing
		if (error) setError(undefined);
	};

	return (
		<FieldWrapper>
			<InputField
				{...props}
				type="tel"
				placeholder={t('Form.Fields.cellphone.placeholder')}
				error={error}
				onChange={handleChange}
				onBlur={handleBlur}
			/>
		</FieldWrapper>
	);
}
