import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CellphoneField from './CellphoneField';

describe('CellphoneField Component', () => {
	it('renders with label and required asterisk', () => {
		render(<CellphoneField label="Custom Label" name="cellphone" required />);
		expect(screen.getByText('Custom Label')).toBeInTheDocument();
		expect(screen.getByText('*')).toBeInTheDocument();
	});

	it('applies placeholder', () => {
		render(<CellphoneField name="cellphone" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;
		expect(input.placeholder).toBe('Form.Fields.cellphone.placeholder');
	});

	it('formats as the user types to (XX) 9 XXXX-XXXX', async () => {
		const user = userEvent.setup();
		render(<CellphoneField name="cellphone" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;

		await user.type(input, '11912345678');
		expect(input.value).toBe('(11) 9 1234-5678');
	});

	it('ignores non-numeric characters and still formats correctly', async () => {
		const user = userEvent.setup();
		render(<CellphoneField name="cellphone" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;

		await user.type(input, 'ab11c9d123e45678');
		expect(input.value).toBe('(11) 9 1234-5678');
	});

	it('shows error on blur for invalid cellphone', async () => {
		const user = userEvent.setup();
		render(<CellphoneField name="cellphone" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;

		await user.type(input, '1191234');
		await user.tab();

		expect(screen.getByText('Form.Fields.cellphone.errors.invalid')).toBeInTheDocument();
	});

	it('clears error when a valid cellphone is entered after an invalid one', async () => {
		const user = userEvent.setup();
		render(<CellphoneField name="cellphone" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;

		await user.type(input, '1191234');
		await user.tab();
		expect(screen.getByText('Form.Fields.cellphone.errors.invalid')).toBeInTheDocument();

		await user.click(input);
		await user.clear(input);
		await user.type(input, '11987654321');
		await user.tab();

		expect(screen.queryByText('Form.Fields.cellphone.errors.invalid')).not.toBeInTheDocument();
	});

	it('respects autoComplete prop', () => {
		render(<CellphoneField name="cellphone" autoComplete="tel" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;
		expect(input.autocomplete).toBe('tel');
	});

	it('uses provided id', () => {
		render(<CellphoneField name="cellphone" id="custom-cell-id" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;
		expect(input.id).toBe('custom-cell-id');
	});
});
