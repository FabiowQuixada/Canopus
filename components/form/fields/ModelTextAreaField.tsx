import { useTranslations } from 'next-intl';
import { useModel, useFormFields } from '../FormFieldsProvider';
import TextAreaField from './TextAreaField';
import type { BaseDTO } from '@/types/base-dto';
import { getModelFieldsProps, FieldBaseProps } from '@/lib/form-utils';

type ModelTextAreaFieldProps = FieldBaseProps & {
	rows?: number;
};

export default function ModelTextAreaField(props: ModelTextAreaFieldProps) {
  const t = useTranslations();
  const model = useModel<BaseDTO>();
  const formData = useFormFields();
  const finalProps = getModelFieldsProps(model!, props, formData, t);

  return (
    <TextAreaField
      {...finalProps}
      rows={props.rows}
    />
  );
}
