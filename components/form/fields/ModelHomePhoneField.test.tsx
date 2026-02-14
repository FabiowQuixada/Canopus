import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { FormFieldsProvider } from '../FormFieldsProvider';
import ModelHomePhoneField from './ModelHomePhoneField';
import type { BaseDTO } from '@/types/base-dto';
import { createUser } from '@/__tests__/factories/userFactory';

describe('ModelHomePhoneField Component', () => {
  const model: BaseDTO = createUser();

	it('renders home phone field with model data', () => {
		render(
			<FormFieldsProvider model={model} fields={{ homePhone: { error: 'Invalid phone' } }}>
				<ModelHomePhoneField attr="homePhone" />
			</FormFieldsProvider>
		);

		const input = screen.getByDisplayValue(model.homePhone.value) as HTMLInputElement;
		expect(screen.getByText('Model.User.Attributes.homePhone.label')).toBeInTheDocument();
		expect(screen.queryByText('*')).not.toBeInTheDocument();
		expect(screen.getByPlaceholderText('Form.Placeholders.homephone')).toBeInTheDocument();
		expect(input.name).toBe('homePhone');
		expect(input.id).toBe('user_homephone');
		expect(screen.getByText('Invalid phone')).toBeInTheDocument();
	});
});
