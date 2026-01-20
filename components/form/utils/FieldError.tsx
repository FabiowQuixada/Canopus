'use client';

type FieldErrorProps = {
	error: string | undefined;
};

export default function FieldError({
	error,
}: FieldErrorProps) {
	return (
		<>
			{error &&
				<p className="text-sm text-red-600">
					{error}
				</p>}
		</>
	);
}
