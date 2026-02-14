import { useModel, useFormFields } from '../FormFieldsProvider';
import SelectField from './SelectField';
import type { BaseDTO } from '@/types/base-dto';
import { FieldBaseProps, getModelFieldsProps } from '@/lib/form-utils';
import { useTranslations } from 'next-intl';

type ModelSelectFieldProps = FieldBaseProps & {
	options: Array<{ value: string; label: string }>;
};

export default function ModelSelectField(props: ModelSelectFieldProps) {
	const t = useTranslations();
	const model = useModel<BaseDTO>();
	const formData = useFormFields();
	const finalProps = getModelFieldsProps(model!, props, formData, t);

	return <SelectField
			{...finalProps}
			options={props.options}
		/>;
}
