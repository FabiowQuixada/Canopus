import { useTranslations } from 'next-intl';
import { useModel, useFormFields } from '../FormFieldsProvider';
import SelectField from './SelectField';
import { BOOLEAN, getDropDownOptions } from '@/lib/constants';
import type { BaseDTO } from '@/types/base-dto';
import { getModelFieldsProps, FieldBaseProps } from '@/lib/form-utils';

export default function ModelBooleanField(props: FieldBaseProps) {
  const t = useTranslations();
  const model = useModel<BaseDTO>();
  const formData = useFormFields();
  const options = getDropDownOptions(BOOLEAN);
  const finalProps = getModelFieldsProps(model!, props, formData, t);

  const defaultValue = finalProps.defaultValue === 'true' ? BOOLEAN.true.value :
    finalProps.defaultValue === 'false' ? BOOLEAN.false.value :
    undefined;

  return (
    <SelectField
      {...finalProps}
      options={options}
      defaultValue={defaultValue}
    />
  );
}
