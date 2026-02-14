import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { FormFieldsProvider } from '../FormFieldsProvider';
import ModelCpfField from './ModelCpfField';
import type { BaseDTO } from '@/types/base-dto';
import { createUser } from '@/__tests__/factories/userFactory';

describe('ModelCpfField Component', () => {
  const model: BaseDTO = createUser();

	it('renders cpf field with model defaults and placeholder', () => {
		render(
			<FormFieldsProvider model={model} fields={{ cpf: { error: 'Invalid CPF' } }}>
				<ModelCpfField attr="cpf" />
			</FormFieldsProvider>
		);

		const input = screen.getByDisplayValue(model.cpf.value) as HTMLInputElement;
		expect(screen.getByText('Model.User.Attributes.cpf.label')).toBeInTheDocument();
		expect(screen.getByText('*')).toBeInTheDocument();
		expect(screen.getByPlaceholderText('Form.Placeholders.cpf')).toBeInTheDocument();
		expect(input.name).toBe('cpf');
		expect(input.id).toBe('user_cpf');
		expect(screen.getByText('Invalid CPF')).toBeInTheDocument();
	});
});
