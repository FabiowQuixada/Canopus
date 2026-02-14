import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { FormFieldsProvider } from '../FormFieldsProvider';
import ModelGenericPhoneField from './ModelGenericPhoneField';
import type { BaseDTO } from '@/types/base-dto';
import { createUser } from '@/__tests__/factories/userFactory';

describe('ModelGenericPhoneField Component', () => {
  const model: BaseDTO = createUser();

  it('renders generic phone field with model data', () => {
    render(
			<FormFieldsProvider model={model} fields={{ contactPhone: { error: 'Invalid phone' } }}>
				<ModelGenericPhoneField attr="contactPhone" />
			</FormFieldsProvider>
		);

		const input = screen.getByDisplayValue(model.contactPhone.value) as HTMLInputElement;
		expect(screen.getByText('Model.User.Attributes.contactPhone.label')).toBeInTheDocument();
		expect(screen.queryByText('*')).not.toBeInTheDocument();
		expect(screen.getByPlaceholderText('Form.Placeholders.cellphone')).toBeInTheDocument();
		expect(input.name).toBe('contactPhone');
		expect(input.id).toBe('user_contactphone');
		expect(screen.getByText('Invalid phone')).toBeInTheDocument();
	});
});