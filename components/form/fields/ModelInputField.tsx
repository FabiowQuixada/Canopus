import { useModel, useFormFields } from '../FormFieldsProvider';
import InputField from './InputField';
import type { BaseDTO } from '@/types/base-dto';
import { FieldBaseProps, getModelFieldsProps } from '@/lib/form-utils';
import { useTranslations } from 'next-intl';

export default function ModelInputField(props: FieldBaseProps) {
	const t = useTranslations();
	const model = useModel<BaseDTO>();
	const formData = useFormFields();
	const finalProps = getModelFieldsProps(model!, props, formData, t);

	return <InputField {...finalProps} />;
}
