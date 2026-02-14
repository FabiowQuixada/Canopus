import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { FormFieldsProvider, useFormFields, useModel } from './FormFieldsProvider';
import type { FieldState } from './types';

type TestModel = {
	__model__: string;
	name: { value: string; required: boolean; type: string };
};

function ModelProbe() {
	const model = useModel<TestModel>();
	return <span data-testid="model-name">{model?.name?.value ?? 'undefined'}</span>;
}

function FieldsProbe() {
	const fields = useFormFields();
	return <span data-testid="field-error">{fields?.name?.error ?? 'undefined'}</span>;
}

describe('FormFieldsProvider Component', () => {
	it('provides model and fields to descendants', () => {
		const model: TestModel = {
			__model__: 'User',
			name: { value: 'Jane Doe', required: true, type: 'string' },
		};
		const fields: FieldState = {
			name: { value: 'Jane Doe', error: 'Required' },
		};

		render(
			<FormFieldsProvider model={model} fields={fields}>
				<ModelProbe />
				<FieldsProbe />
			</FormFieldsProvider>
		);

		expect(screen.getByTestId('model-name')).toHaveTextContent('Jane Doe');
		expect(screen.getByTestId('field-error')).toHaveTextContent('Required');
	});

	it('returns undefined for hooks outside provider', () => {
		render(
			<>
				<ModelProbe />
				<FieldsProbe />
			</>
		);

		expect(screen.getByTestId('model-name')).toHaveTextContent('undefined');
		expect(screen.getByTestId('field-error')).toHaveTextContent('undefined');
	});
});
