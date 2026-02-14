import { useTranslations } from 'next-intl';
import { useModel, useFormFields } from '../FormFieldsProvider';
import GenericPhoneField from './GenericPhoneField';
import type { BaseDTO } from '@/types/base-dto';
import { FieldBaseProps, getModelFieldsProps } from '@/lib/form-utils';

export default function ModelGenericPhoneField(props: FieldBaseProps) {
  const t = useTranslations();
  const model = useModel<BaseDTO>();
  const formData = useFormFields();
  const finalProps = getModelFieldsProps(model!, props, formData, t);

  return <GenericPhoneField {...finalProps} />;
}
