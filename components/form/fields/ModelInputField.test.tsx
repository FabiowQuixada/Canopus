import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { FormFieldsProvider } from '../FormFieldsProvider';
import ModelInputField from './ModelInputField';
import type { BaseDTO } from '@/types/base-dto';

describe('ModelInputField Component', () => {
	const model: BaseDTO = {
		__model__: 'User',
		id: { value: 123, required: true, type: 'number' },
		name: { value: 'Jane Doe', required: true, type: 'string' },
	};

	it('renders label, default value, and error from model and form state', () => {
		render(
			<FormFieldsProvider
				model={model}
				fields={{ name: { error: 'Required' } }}
			>
				<ModelInputField attr="name" />
			</FormFieldsProvider>
		);

		expect(
			screen.getByText('Model.User.Attributes.name.label')
		).toBeInTheDocument();
		expect(screen.getByText('*')).toBeInTheDocument();
		expect(screen.getByDisplayValue('Jane Doe')).toBeInTheDocument();
		expect(screen.getByText('Required')).toBeInTheDocument();
	});

	it('uses generated id and name attributes', () => {
		render(
			<FormFieldsProvider model={model}>
				<ModelInputField attr="name" />
			</FormFieldsProvider>
		);

		const input = screen.getByRole('textbox') as HTMLInputElement;
		expect(input.name).toBe('name');
		expect(input.id).toBe('user_name');
	});
});
