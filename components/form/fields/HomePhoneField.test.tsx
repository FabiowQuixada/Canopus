import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import HomePhoneField from './HomePhoneField';

describe('HomePhoneField Component', () => {
	it('renders with label and required asterisk', () => {
		render(<HomePhoneField label="Telefone Fixo" name="homephone" required />);
		expect(screen.getByText('Telefone Fixo')).toBeInTheDocument();
		expect(screen.getByText('*')).toBeInTheDocument();
	});

	it('applies placeholder', () => {
		render(<HomePhoneField name="homephone" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;
		expect(input.placeholder).toBe('Form.Fields.homephone.placeholder');
	});

	it('formats as (XX) XXXX-XXXX while typing', async () => {
		const user = userEvent.setup();
		render(<HomePhoneField name="homephone" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;

		await user.type(input, '1133445566');
		expect(input.value).toBe('(11) 3344-5566');
	});

	it('ignores non-numeric characters', async () => {
		const user = userEvent.setup();
		render(<HomePhoneField name="homephone" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;

		await user.type(input, 'ab11c3344d5566');
		expect(input.value).toBe('(11) 3344-5566');
	});

	it('shows error on blur for invalid home phone', async () => {
		const user = userEvent.setup();
		render(<HomePhoneField name="homephone" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;

		await user.type(input, '1133');
		await user.tab();

		expect(screen.getByText('Form.Fields.homephone.errors.invalid')).toBeInTheDocument();
	});

	it('clears error when a valid home phone is entered after an invalid one', async () => {
		const user = userEvent.setup();
		render(<HomePhoneField name="homephone" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;

		await user.type(input, '1133');
		await user.tab();
		expect(screen.getByText('Form.Fields.homephone.errors.invalid')).toBeInTheDocument();

		await user.click(input);
		await user.clear(input);
		await user.type(input, '1133445566');
		await user.tab();

		expect(screen.queryByText('Form.Fields.homephone.errors.invalid')).not.toBeInTheDocument();
	});

	it('respects autoComplete prop', () => {
		render(<HomePhoneField name="homephone" autoComplete="tel" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;
		expect(input.autocomplete).toBe('tel');
	});

	it('uses provided id', () => {
		render(<HomePhoneField name="homephone" id="custom-home-id" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;
		expect(input.id).toBe('custom-home-id');
	});
});
