import { useEffect, useState } from 'react';
import { REGEX } from '@/lib/constants';
import { useTranslations } from 'next-intl';
import InputField from './InputField';
import { getFormattedHomePhone } from '@/lib/form-utils';
import FieldWrapper from '../utils/FieldWrapper';

type HomePhoneFieldProps = {
	defaultValue?: string;
	label?: string;
	error?: string;
	id?: string;
	required?: boolean;
	name?: string;
	autoComplete?: string;
};

// Props are not destructed so that they can be more easily passed to <InputField> component;
export default function HomePhoneField(props: HomePhoneFieldProps) {
	const [error, setError] = useState<string | undefined>(props.error);
	const t = useTranslations();

	useEffect(() => {
		setError(props.error);
	}, [props.error]);

	const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
		const value = e.target.value;

		setError(value && !REGEX.HOME_PHONE.test(value) ?
			t('Form.Fields.homephone.errors.invalid') :
		  undefined);
	};

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		e.target.value = getFormattedHomePhone(e.target.value);

		if (error) setError(undefined);
	};

	return (
		<FieldWrapper>
			<InputField
				{...props}
				type="tel"
				placeholder={t('Form.Fields.homephone.placeholder')}
				error={error}
				onChange={handleChange}
				onBlur={handleBlur}
			/>
		</FieldWrapper>
	);
}
