'use client';

import InputField from "./InputField";

type PasswordFieldProps = {
  name?: string;
  defaultValue?: string;
  label?: string;
  error?: string;
  required?: boolean;
};

export default function PasswordField({
  name = 'password',
  defaultValue,
  error,
  label = 'Password',
  required = false,
}: PasswordFieldProps) {
    return (
      <InputField
          type="password"
          name={name}
          autoComplete="current-password"
          required={required}
          defaultValue={defaultValue}
          error={error}
          label={label}
        />
  );
}