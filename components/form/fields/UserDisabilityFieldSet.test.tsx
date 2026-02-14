import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { IntlProvider } from 'use-intl';
import UserDisabilityFieldSet from './UserDisabilityFieldSet';
import { BOOLEAN, USER } from '@/lib/constants';
import { createUser } from '@/__tests__/factories/userFactory';
import { UserProvider } from '@/components/providers/UserProvider';
import { FormFieldsProvider } from '../FormFieldsProvider';

const user = createUser();

const renderWithIntl = (ui: React.ReactElement) =>
	render(
		<IntlProvider
			locale="pt-BR"
			messages={{
				Form: { Fields: { Common: { select: '' } } },
			}}
		>
			<UserProvider user={user}>
				<FormFieldsProvider model={user}>
					{ui}
				</FormFieldsProvider>
			</UserProvider>
		</IntlProvider>
	);

describe('UserDisabilityFieldSet Component', () => {
	it('renders both select fields', () => {
		renderWithIntl(<UserDisabilityFieldSet />);
		const selects = screen.getAllByRole('combobox');
		expect(selects).toHaveLength(2);
	});

	it('disables disability type select when no "has disability" option is selected', async () => {
		const user = userEvent.setup();
		renderWithIntl(<UserDisabilityFieldSet />);

		const selects = screen.getAllByRole('combobox');
		const disabilitySelect = selects[0] as HTMLSelectElement;
		const disabilityTypeSelect = selects[1] as HTMLSelectElement;

		await user.selectOptions(disabilitySelect, '');

		expect(disabilityTypeSelect).toBeDisabled();
	});
	
  it('disables disability type select when selecting "has disability" "no" option', async () => {
		const user = userEvent.setup();
		renderWithIntl(<UserDisabilityFieldSet />);

		const selects = screen.getAllByRole('combobox');
		const disabilitySelect = selects[0] as HTMLSelectElement;
		const disabilityTypeSelect = selects[1] as HTMLSelectElement;

		await user.selectOptions(disabilitySelect, BOOLEAN.false.value.toString());

		expect(disabilityTypeSelect).toBeDisabled();
	});

	it('enables disability type select when selecting "has disability" "yes" option', async () => {
		const user = userEvent.setup();
		renderWithIntl(<UserDisabilityFieldSet />);

		const selects = screen.getAllByRole('combobox');
		const disabilitySelect = selects[0] as HTMLSelectElement;
		const disabilityTypeSelect = selects[1] as HTMLSelectElement;

		await user.selectOptions(disabilitySelect, BOOLEAN.true.value.toString());

		expect(disabilityTypeSelect).not.toBeDisabled();
	});

	it('clears disability type when no "has disability" option is selected', async () => {
		const user = userEvent.setup();
		renderWithIntl(<UserDisabilityFieldSet />);

		const selects = screen.getAllByRole('combobox');
		const disabilitySelect = selects[0] as HTMLSelectElement;
		const disabilityTypeSelect = selects[1] as HTMLSelectElement;

		await user.selectOptions(disabilitySelect, BOOLEAN.true.value.toString());
		await user.selectOptions(disabilityTypeSelect, USER.DISABILITY_TYPE.VISUAL.value.toString());
		await user.selectOptions(disabilitySelect, '');

		expect(disabilityTypeSelect.value).toBe('');
	});

	it('clears disability type when selecting "no"', async () => {
		const user = userEvent.setup();
		renderWithIntl(<UserDisabilityFieldSet />);

		const selects = screen.getAllByRole('combobox');
		const disabilitySelect = selects[0] as HTMLSelectElement;
		const disabilityTypeSelect = selects[1] as HTMLSelectElement;

		await user.selectOptions(disabilitySelect, BOOLEAN.true.value.toString());
		await user.selectOptions(disabilityTypeSelect, USER.DISABILITY_TYPE.VISUAL.value.toString());
		await user.selectOptions(disabilitySelect, BOOLEAN.false.value.toString());

		expect(disabilityTypeSelect.value).toBe('');
	});
});
