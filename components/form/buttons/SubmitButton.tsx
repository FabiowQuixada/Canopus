'use client';

import { useFormStatus } from 'react-dom';
import { isFullWidth } from 'validator';

type SubmitButtonProps = {
  label: string;
  loadingLabel: string;
	isFullWidth?: boolean;
};

export default function SubmitButton({
	label,
	loadingLabel,
	isFullWidth = false
}: SubmitButtonProps) {

	const { pending } = useFormStatus();

	return (
		<button
			type="submit"
			disabled={pending}
			className={`inline-flex ${isFullWidth ? 'w-full' : 'w-auto'} items-center justify-center rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:bg-indigo-400 disabled:opacity-80`}
		>
			{pending ? loadingLabel : label}
		</button>
	);
}
