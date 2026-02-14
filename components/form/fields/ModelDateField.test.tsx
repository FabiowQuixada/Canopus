import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { FormFieldsProvider } from '../FormFieldsProvider';
import ModelDateField from './ModelDateField';
import type { BaseDTO } from '@/types/base-dto';
import { createUser } from '@/__tests__/factories/userFactory';
import { convertToDisplayFormat } from '@/lib/date-utils';

describe('ModelDateField Component', () => {
  const model: BaseDTO = createUser();

  it('renders date input with converted value and min/max attrs', () => {
		render(
			<FormFieldsProvider model={model} fields={{ birthday: { error: 'Invalid date' } }}>
				<ModelDateField attr="birthday" min="2020-01-01" max="2030-12-31" />
			</FormFieldsProvider>
		);

		const input = screen.getByPlaceholderText('Form.Placeholders.date') as HTMLInputElement;
		expect(screen.getByText('Model.User.Attributes.birthday.label')).toBeInTheDocument();
		expect(screen.getByText('*')).toBeInTheDocument();
		expect(input.value).toBe(convertToDisplayFormat(model.birthday.value));
		expect(input.name).toBe('birthday');
		expect(input.id).toBe('user_birthday');
		expect(input.min).toBe('2020-01-01');
		expect(input.max).toBe('2030-12-31');
		expect(screen.getByText('Invalid date')).toBeInTheDocument();
	});
});
