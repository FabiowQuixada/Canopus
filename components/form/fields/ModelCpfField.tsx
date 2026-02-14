import { useModel, useFormFields } from '../FormFieldsProvider';
import CpfField from './CpfField';
import type { BaseDTO } from '@/types/base-dto';
import { FieldBaseProps, getModelFieldsProps } from '@/lib/form-utils';
import { useTranslations } from 'next-intl';

export default function ModelCpfField(props: FieldBaseProps) {
	const t = useTranslations();
	const model = useModel<BaseDTO>();
	const formData = useFormFields();
	const finalProps = getModelFieldsProps(model!, props, formData, t);

	return <CpfField {...finalProps} />;
}
