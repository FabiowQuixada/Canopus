import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { FormFieldsProvider } from '../FormFieldsProvider';
import ModelEmailField from './ModelEmailField';
import type { BaseDTO } from '@/types/base-dto';
import { createUser } from '@/__tests__/factories/userFactory';

describe('ModelEmailField Component', () => {
  const model: BaseDTO = createUser();

  it('renders email input from model data', () => {
		render(
			<FormFieldsProvider model={model} fields={{ email: { error: 'Invalid email' } }}>
				<ModelEmailField attr="email" />
			</FormFieldsProvider>
		);

		const input = screen.getByDisplayValue(model.email.value) as HTMLInputElement;
		expect(screen.getByText('Model.User.Attributes.email.label')).toBeInTheDocument();
		expect(screen.getByText('*')).toBeInTheDocument();
		expect(input.type).toBe('email');
		expect(input.name).toBe('email');
		expect(input.id).toBe('user_email');
		expect(screen.getByText('Invalid email')).toBeInTheDocument();
	});
});
