import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CpfField from './CpfField';

describe('CpfField Component', () => {
	it('renders CPF field with label', () => {
		render(<CpfField label="CPF" name="cpf" />);
		expect(screen.getByText('CPF')).toBeInTheDocument();
	});

	it('renders with placeholder', () => {
		render(<CpfField name="cpf" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;
		expect(input.placeholder).toBe('Form.Fields.cpf.placeholder');
	});

	it('formats CPF as user types - partial input', async () => {
		const user = userEvent.setup();
		render(<CpfField name="cpf" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;

		await user.type(input, '1234');
		expect(input.value).toBe('123.4');

		await user.clear(input);
		await user.type(input, '12345678');
		expect(input.value).toBe('123.456.78');
	});

	it('formats complete CPF', async () => {
		const user = userEvent.setup();
		render(<CpfField name="cpf" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;

		await user.type(input, '12345678901');
		expect(input.value).toBe('123.456.789-01');
	});

	it('removes non-numeric characters during formatting', async () => {
		const user = userEvent.setup();
		render(<CpfField name="cpf" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;

		await user.type(input, '123456789ab01!@#');
		await user.type(input, '01');
		expect(input.value).toBe('123.456.789-01');
	});

	it('limits input to 11 digits', async () => {
		const user = userEvent.setup();
		render(<CpfField name="cpf" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;

		await user.type(input, '123456789012345');
		expect(input.value).toBe('123.456.789-01');
	});

	it('validates invalid CPF on blur', async () => {
		const user = userEvent.setup();
		render(<CpfField name="cpf" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;

		await user.type(input, '11111111111');
		await user.tab();

		expect(screen.getByText('Form.Fields.cpf.errors.invalid')).toBeInTheDocument();
	});

	it('validates valid CPF on blur - no error', async () => {
		const user = userEvent.setup();
		render(<CpfField name="cpf" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;

		await user.type(input, '52998224725');
		await user.tab();

		expect(screen.queryByText('Form.Fields.cpf.errors.invalid')).not.toBeInTheDocument();
	});

	it('validates complete CPF immediately after typing 11 digits', async () => {
		const user = userEvent.setup();
		render(<CpfField name="cpf" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;

		await user.type(input, '11111111111');

		expect(screen.getByText('Form.Fields.cpf.errors.invalid')).toBeInTheDocument();
	});

	it('clears error when valid CPF is entered', async () => {
		const user = userEvent.setup();
		render(<CpfField name="cpf" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;

		await user.type(input, '11111111111');
		expect(screen.getByText('Form.Fields.cpf.errors.invalid')).toBeInTheDocument();

		await user.clear(input);
		await user.type(input, '52998224725');
		expect(screen.queryByText('Form.Fields.cpf.errors.invalid')).not.toBeInTheDocument();
	});

	it('renders required asterisk when required is true', () => {
		render(<CpfField label="CPF" name="cpf" required={true} />);
		expect(screen.getByText('*')).toBeInTheDocument();
		expect(screen.getByText('*')).toHaveClass('text-red-600');
	});

	it('sets default value when provided', () => {
		render(<CpfField name="cpf" defaultValue="529.982.247-25" />);
		const input = screen.getByDisplayValue('529.982.247-25') as HTMLInputElement;
		expect(input.value).toBe('529.982.247-25');
	});

	it('renders with custom id when provided', () => {
		render(<CpfField name="cpf" id="custom-cpf-id" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;
		expect(input.id).toBe('custom-cpf-id');
	});
});
