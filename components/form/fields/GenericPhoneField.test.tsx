import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import GenericPhoneField from './GenericPhoneField';

describe('GenericPhoneField Component', () => {
	it('renders with label and required asterisk', () => {
		render(<GenericPhoneField label="Custom Label" name="phone" required />);
		expect(screen.getByText('Custom Label')).toBeInTheDocument();
		expect(screen.getByText('*')).toBeInTheDocument();
	});

	it('applies placeholder', () => {
		render(<GenericPhoneField name="phone" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;
		expect(input.placeholder).toBe('Form.Fields.cellphone.placeholder');
	});

	it('formats as (XX) XXXX-XXXX for 10 digits (home phone)', async () => {
		const user = userEvent.setup();
		render(<GenericPhoneField name="phone" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;

		await user.type(input, '1133445566');
		expect(input.value).toBe('(11) 3344-5566');
	});

	it('formats as (XX) 9 XXXX-XXXX for 11 digits (cellphone)', async () => {
		const user = userEvent.setup();
		render(<GenericPhoneField name="phone" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;

		await user.type(input, '11987654321');
		expect(input.value).toBe('(11) 9 8765-4321');
	});

	it('switches formatting from home phone to cellphone as user types 11th digit', async () => {
		const user = userEvent.setup();
		render(<GenericPhoneField name="phone" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;

		// Type 10 digits first (home phone format)
		await user.type(input, '1133445566');
		expect(input.value).toBe('(11) 3344-5566');

		// Add 11th digit to switch to cellphone format
		await user.type(input, '7');
		expect(input.value).toBe('(11) 3 3445-5667');
	});

	it('ignores non-numeric characters', async () => {
		const user = userEvent.setup();
		render(<GenericPhoneField name="phone" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;

		await user.type(input, 'ab11c9876d5432e1');
		expect(input.value).toBe('(11) 9 8765-4321');
	});

	it('shows error on blur for invalid phone number', async () => {
		const user = userEvent.setup();
		render(<GenericPhoneField name="phone" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;

		await user.type(input, '1133');
		await user.tab();

		expect(screen.getByText('Form.Fields.homephone.errors.invalid')).toBeInTheDocument();
	});

	it('does not show error for valid 10-digit phone', async () => {
		const user = userEvent.setup();
		render(<GenericPhoneField name="phone" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;

		await user.type(input, '1133445566');
		await user.tab();

		expect(screen.queryByText('Form.Fields.homephone.errors.invalid')).not.toBeInTheDocument();
	});

	it('does not show error for valid 11-digit phone', async () => {
		const user = userEvent.setup();
		render(<GenericPhoneField name="phone" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;

		await user.type(input, '11987654321');
		await user.tab();

		expect(screen.queryByText('Form.Fields.homephone.errors.invalid')).not.toBeInTheDocument();
	});

	it('clears error when valid phone is entered after invalid one', async () => {
		const user = userEvent.setup();
		render(<GenericPhoneField name="phone" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;

		await user.type(input, '1133');
		await user.tab();
		expect(screen.getByText('Form.Fields.homephone.errors.invalid')).toBeInTheDocument();

		await user.click(input);
		await user.clear(input);
		await user.type(input, '11987654321');
		await user.tab();

		expect(screen.queryByText('Form.Fields.homephone.errors.invalid')).not.toBeInTheDocument();
	});

	it('respects autoComplete prop', () => {
		render(<GenericPhoneField name="phone" autoComplete="tel" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;
		expect(input.autocomplete).toBe('tel');
	});

	it('uses provided id', () => {
		render(<GenericPhoneField name="phone" id="custom-phone-id" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;
		expect(input.id).toBe('custom-phone-id');
	});

	it('sets default value when provided', () => {
		render(<GenericPhoneField name="phone" defaultValue="(11) 3344-5566" />);
		const input = screen.getByDisplayValue('(11) 3344-5566') as HTMLInputElement;
		expect(input.value).toBe('(11) 3344-5566');
	});
});
