import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { FormFieldsProvider } from '../FormFieldsProvider';
import ModelTextAreaField from './ModelTextAreaField';
import type { BaseDTO } from '@/types/base-dto';
import { createUser } from '@/__tests__/factories/userFactory';

describe('ModelTextAreaField Component', () => {
  const model: BaseDTO = createUser();

	it('renders textarea with model label/value and error', () => {
		render(
			<FormFieldsProvider model={model} fields={{ medicalConditions: { error: 'Too short' } }}>
				<ModelTextAreaField attr="medicalConditions" rows={5} />
			</FormFieldsProvider>
		);

		const textarea = screen.getByRole('textbox') as HTMLTextAreaElement;
		expect(screen.getByText('Model.User.Attributes.medicalConditions.label')).toBeInTheDocument();
		expect(screen.queryByText('*')).not.toBeInTheDocument();
		expect(textarea.value).toBe(model.medicalConditions.value);
		expect(textarea.rows).toBe(5);
		expect(textarea.name).toBe('medicalConditions');
		expect(textarea.id).toBe('user_medicalconditions');
		expect(screen.getByText('Too short')).toBeInTheDocument();
	});
});
