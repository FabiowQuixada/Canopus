import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { IntlProvider } from 'next-intl';
import DateField from './DateField';

const messages = {
	'Form.Fields.Common.errors.invalidDate': 'Data inválida',
};

const renderWithIntl = (ui: React.ReactElement) =>
	render(
		<IntlProvider locale="pt-BR" messages={messages}>
			{ui}
		</IntlProvider>
	);

describe('DateField Component', () => {
	it('renders label and placeholder', () => {
		renderWithIntl(<DateField name="birth" label="Data de nascimento" />);
		expect(screen.getByText('Data de nascimento')).toBeInTheDocument();
		expect(screen.getByPlaceholderText('Form.Placeholders.date')).toBeInTheDocument();
	});

	it('formats user input to dd/MM/yyyy as they type', async () => {
		const user = userEvent.setup();
		renderWithIntl(<DateField name="birth" label="Data" />);
		const input = screen.getByPlaceholderText('Form.Placeholders.date');

		await user.type(input, '23012026');
		expect(input).toHaveValue('23/01/2026');
	});

	it('renders defaultValue in display format', () => {
		renderWithIntl(
			<DateField name="birth" label="Data" defaultValue="2024-02-01" />
		);
		const input = screen.getByPlaceholderText('Form.Placeholders.date') as HTMLInputElement;
		expect(input.value).toBe('01/02/2024');
	});
});
