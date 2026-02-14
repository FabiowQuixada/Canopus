import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { FormFieldsProvider } from '../FormFieldsProvider';
import ModelBooleanField from './ModelBooleanField';
import type { BaseDTO } from '@/types/base-dto';
import { createUser } from '@/__tests__/factories/userFactory';

describe('ModelBooleanField Component', () => {
  const model: BaseDTO = createUser();
  
	it('renders boolean options and maps true default value', () => {
		render(
			<FormFieldsProvider model={model}>
				<ModelBooleanField attr="isPersonWithDisability" />
			</FormFieldsProvider>
		);

		const select = screen.getByRole('combobox') as HTMLSelectElement;
		expect(screen.getByText('Model.User.Attributes.isPersonWithDisability.label')).toBeInTheDocument();
		expect(select.value).toBe('0');
		expect(select.name).toBe('isPersonWithDisability');
		expect(select.id).toBe('user_ispersonwithdisability');
		expect(screen.getByRole('option', { name: 'Sim' })).toBeInTheDocument();
		expect(screen.getByRole('option', { name: 'Não' })).toBeInTheDocument();
	});

	it('maps false default value and renders form error', () => {
		render(
			<FormFieldsProvider model={model} fields={{ isPersonWithDisability: { error: 'Invalid value' } }}>
				<ModelBooleanField attr="isPersonWithDisability" />
			</FormFieldsProvider>
		);

		const select = screen.getByRole('combobox') as HTMLSelectElement;
		expect(select.value).toBe('0');
		expect(screen.getByText('Invalid value')).toBeInTheDocument();
	});
});