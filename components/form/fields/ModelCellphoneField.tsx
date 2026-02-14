import { useTranslations } from 'next-intl';
import { useModel, useFormFields } from '../FormFieldsProvider';
import CellphoneField from './CellphoneField';
import type { BaseDTO } from '@/types/base-dto';
import { getModelFieldsProps, FieldBaseProps } from '@/lib/form-utils';

export default function ModelCellphoneField(props: FieldBaseProps) {
  const t = useTranslations();
  const model = useModel<BaseDTO>();
  const formData = useFormFields();
  const finalProps = getModelFieldsProps(model!, props, formData, t);

  return <CellphoneField {...finalProps} />;
}
