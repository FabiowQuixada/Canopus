import { useTranslations } from 'next-intl';
import { useModel, useFormFields } from '../FormFieldsProvider';
import EmailField from './EmailField';
import type { BaseDTO } from '@/types/base-dto';
import { getModelFieldsProps, FieldBaseProps } from '@/lib/form-utils';

export default function ModelEmailField(props: FieldBaseProps) {
  const t = useTranslations();
  const model = useModel<BaseDTO>();
  const formData = useFormFields();
  const finalProps = getModelFieldsProps(model!, props, formData, t);

  return <EmailField {...finalProps} />;
}
