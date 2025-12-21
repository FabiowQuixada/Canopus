'use client';

type FieldProps = {
  defaultValue?: string;
  value?: string;
  label?: string;
  regex?: RegExp;
  error?: string;
  id?: string;
  required?: boolean;
  type?: string;
  name?: string;
  autoComplete?: string;
};

export default function InputField({
  name,
  defaultValue,
  error,
  label,
  id,
  type = 'text',
  required = false,
  autoComplete,
}: FieldProps) {
    return (
      <label className="block space-y-1 text-sm font-medium text-zinc-700 dark:text-zinc-200">
        <span>{label}</span>
        <input
          type={type}
          name={name}
          required={required}
          defaultValue={defaultValue}
          autoComplete={autoComplete}
          id={name || id}
          className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-2 ring-transparent transition focus:border-zinc-300 focus:ring-indigo-200 disabled:cursor-not-allowed disabled:opacity-70 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:focus:border-zinc-600 dark:focus:ring-indigo-400/30"
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
      </label>
  );
}