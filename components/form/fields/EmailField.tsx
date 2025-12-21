'use client';

import InputField from "./InputField";

type FieldProps = {
  name?: string;
  defaultValue?: string;
  label?: string;
  error?: string;
  id?: string;
  required?: boolean;
};

export default function EmailField({
  name = 'email',
  defaultValue,
  error,
  label = 'Email',
  id,
  required = false,
}: FieldProps) {
    return (
      <InputField
        type="email"
        name={name}
        defaultValue={defaultValue}
        label={label}
        id={id}
        required={required}
        error={error}
      />
  );
}