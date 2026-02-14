import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { FormFieldsProvider } from '../FormFieldsProvider';
import ModelSelectField from './ModelSelectField';
import type { BaseDTO } from '@/types/base-dto';
import { createUser } from '@/__tests__/factories/userFactory';
import { USER, getDropDownOptions } from '@/lib/constants';

describe('ModelSelectField Component', () => {
  const model: BaseDTO = createUser();

	it('renders model-derived props and select options', () => {
		render(
			<FormFieldsProvider model={model} fields={{ race: { error: 'Required' } }}>
				<ModelSelectField attr="race" options={getDropDownOptions(USER.RACE)} />
			</FormFieldsProvider>
		);

		const select = screen.getByRole('combobox') as HTMLSelectElement;
		expect(screen.getByText('Model.User.Attributes.race.label')).toBeInTheDocument();
		expect(screen.getByText('*')).toBeInTheDocument();
		expect(Number(select.value)).toBe(USER.RACE.PARDA.value);
		expect(select.name).toBe('race');
		expect(select.id).toBe('user_race');
		expect(screen.getByText(USER.RACE.AMARELA.label)).toBeInTheDocument();
		expect(screen.getByText(USER.RACE.PARDA.label)).toBeInTheDocument();
		expect(screen.getByText(USER.RACE.PRETA.label)).toBeInTheDocument();
		expect(screen.getByText(USER.RACE.BRANCA.label)).toBeInTheDocument();
		expect(screen.getByText(USER.RACE.INDIGENA.label)).toBeInTheDocument();
		expect(screen.getByText('Required')).toBeInTheDocument();
	});
});
