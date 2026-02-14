import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { FormFieldsProvider } from '../FormFieldsProvider';
import ModelCellphoneField from './ModelCellphoneField';
import type { BaseDTO } from '@/types/base-dto';
import { createUser } from '@/__tests__/factories/userFactory';

describe('ModelCellphoneField Component', () => {
  const model: BaseDTO = createUser();

	it('renders cellphone field with model data', () => {
		render(
			<FormFieldsProvider model={model} fields={{ cellphone: { error: 'Invalid phone' } }}>
				<ModelCellphoneField attr="cellphone" />
			</FormFieldsProvider>
		);

		const input = screen.getByDisplayValue(model.cellphone.value) as HTMLInputElement;
		expect(screen.getByText('Model.User.Attributes.cellphone.label')).toBeInTheDocument();
		expect(screen.getByText('*')).toBeInTheDocument();
		expect(screen.getByPlaceholderText('Form.Placeholders.cellphone')).toBeInTheDocument();
		expect(input.name).toBe('cellphone');
		expect(input.id).toBe('user_cellphone');
		expect(screen.getByText('Invalid phone')).toBeInTheDocument();
	});
});
