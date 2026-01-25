'use client';

import { useTranslations } from 'use-intl';
import { ChangeEvent } from 'react';
import FieldLabel from '../utils/FieldLabel';
import FieldError from '../utils/FieldError';
import FieldWrapper from '../utils/FieldWrapper';

type SelectFieldProps = {
	defaultValue?: string;
	label?: string;
	error?: string;
	id?: string;
	required?: boolean;
	name?: string;
	disabled?: boolean;
	readonly?: boolean;
	options: Array<{ value: string; label: string }>;
	onChange?: (e: ChangeEvent<HTMLSelectElement>) => void;
};

// Props are not destructed so that they can be more easily passed to <select> element;
export default function SelectField(props: SelectFieldProps) {
	const t = useTranslations();

	return (
		<FieldWrapper>
			<FieldLabel label={props.label} required={props.required} />
			<select
				{...props}
				defaultValue={props.defaultValue}
				className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-2 ring-transparent transition focus:border-zinc-300 focus:ring-indigo-200 disabled:cursor-not-allowed disabled:opacity-70 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:focus:border-zinc-600 dark:focus:ring-indigo-400/30"
			>
				<option value="" selected={props.defaultValue === ''}>
					{t('Form.Fields.Common.select')}
				</option>
				{props.options.map((option) =>
					<option 
						key={option.value}
						value={option.value}
						selected={props.defaultValue === option.value}
					>
						{option.label}
					</option>
				)}
			</select>
			<FieldError error={props.error} />
		</FieldWrapper>
	);
}
