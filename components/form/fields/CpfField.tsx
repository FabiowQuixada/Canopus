'use client';

import { useEffect, useState } from 'react';
import { validate as validadeCpf } from 'gerador-validador-cpf';
import { useTranslations } from 'next-intl';
import InputField from './InputField';
import FieldWrapper from '../utils/FieldWrapper';

type CpfFieldProps = {
	defaultValue?: string;
	label?: string;
	error?: string;
	id?: string;
	required?: boolean;
	name?: string;
	autoComplete?: string;
};

// Props are not destructed so that they can be more easily passed to <InputField> component;
export default function CpfField(props: CpfFieldProps) {
	const [error, setError] = useState<string | undefined>(props.error);
	const t = useTranslations();

	useEffect(() => {
		setError(props.error);
	}, [props.error]);

	const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
		const value = e.target.value.replace(/\D/g, '');

		setError(value && !validadeCpf(value) ?
			t('Form.Fields.cpf.errors.invalid') :
			undefined);
	};

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		let value = e.target.value.replace(/\D/g, '');
		if (value.length > 11) value = value.slice(0, 11);

		const formatted = value
			.replace(/(\d{3})(\d)/, '$1.$2')
			.replace(/(\d{3})\.(\d{3})(\d)/, '$1.$2.$3')
			.replace(/(\d{3})\.(\d{3})\.(\d{3})(\d)/, '$1.$2.$3-$4');

		e.target.value = formatted;

		// Validate when CPF is complete (11 digits)
		if (value.length === 11) {
			setError(!validadeCpf(value) ?
				t('Form.Fields.cpf.errors.invalid') :
				undefined);
		}
	};

	return (
		<FieldWrapper>
			<InputField
				{...props}
				placeholder={t('Form.Fields.cpf.placeholder')}
				error={error}
				onChange={handleChange}
				onBlur={handleBlur}
			/>
		</FieldWrapper>
	);
}
