import { useTranslations } from 'next-intl';
import { useModel, useFormFields } from '../FormFieldsProvider';
import DateField from './DateField';
import type { BaseDTO } from '@/types/base-dto';
import { getModelFieldsProps, FieldBaseProps } from '@/lib/form-utils';

type ModelDateFieldProps = FieldBaseProps & {
	min?: string;
	max?: string;
};

export default function ModelDateField(props: ModelDateFieldProps) {
  const t = useTranslations();
  const model = useModel<BaseDTO>();
  const formData = useFormFields();
  const finalProps = getModelFieldsProps(model!, props, formData, t);

  return (
    <DateField
      {...finalProps}
      min={props.min}
      max={props.max}
    />
  );
}
