'use client';

type FieldLabelProps = {
	label?: string;
	required?: boolean;
};

export default function FieldLabel({
	label,
	required = false,
}: FieldLabelProps) {
	return (
		<span>
			{label}
			{required && <span className="text-red-600">*</span>}
		</span>
	);
}
