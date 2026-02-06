import FieldLabel from '../utils/FieldLabel';
import FieldError from '../utils/FieldError';
import FieldWrapper from '../utils/FieldWrapper';

type FieldProps = {
  defaultValue?: string;
  value?: string;
  label?: string;
  regex?: RegExp;
  error?: string;
  id?: string;
  required?: boolean;
	disabled?: boolean;
  type?: string;
  name?: string;
  autoComplete?: string;
	placeholder?: string;
	onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
	onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
};

export default function InputField(props: FieldProps) {
	return (
		<FieldWrapper>
			<FieldLabel label={props.label} required={props.required} />
			<input
				type="text"
				id={props.id || props.name}
				{...props}
				className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-2 ring-transparent transition focus:border-zinc-300 focus:ring-indigo-200 disabled:cursor-not-allowed disabled:opacity-70 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:focus:border-zinc-600 dark:focus:ring-indigo-400/30"
			/>
			<FieldError error={props.error} />
		</FieldWrapper>
	);
}
