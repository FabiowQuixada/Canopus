'use client';

type FieldWrapperProps = {
	children: React.ReactNode;
};

export default function FieldWrapper({
	children,
}: FieldWrapperProps) {
	return (
		<label className="block space-y-1 text-sm font-medium text-zinc-700 dark:text-zinc-200">
			{children}
		</label>
	);
}
