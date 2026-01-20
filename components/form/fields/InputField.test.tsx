import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import InputField from './InputField';

describe('InputField Component', () => {
	it('renders input field with label', () => {
		render(<InputField label="My Name Label" name="name" />);
		expect(screen.getByText('My Name Label')).toBeInTheDocument();
	});

	it('renders input with correct type', () => {
		render(<InputField type="text" name="name" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;
		expect(input.type).toBe('text');
	});

	it('renders required asterisk when required is true', () => {
		render(<InputField label="Name" name="name" required={true} />);
		expect(screen.getByText('*')).toBeInTheDocument();
		expect(screen.getByText('*')).toHaveClass('text-red-600');
	});

	it('does not render required asterisk when required is false', () => {
		render(<InputField label="Name" name="name" required={false} />);
		expect(screen.queryByText('*')).not.toBeInTheDocument();
	});

	it('renders placeholder text', () => {
		render(<InputField placeholder="Enter your name" name="name" />);
		const input = screen.getByPlaceholderText('Enter your name') as HTMLInputElement;
		expect(input).toBeInTheDocument();
	});

	it('sets default value when provided', () => {
		render(<InputField defaultValue="John Doe" name="name" />);
		const input = screen.getByDisplayValue('John Doe') as HTMLInputElement;
		expect(input.value).toBe('John Doe');
	});

	it('renders error message when error is provided', () => {
		render(<InputField label="Name" name="name" error="Invalid name" />);
		expect(screen.getByText('Invalid name')).toBeInTheDocument();
		expect(screen.getByText('Invalid name')).toHaveClass('text-red-600');
	});

	it('does not render error message when error is undefined', () => {
		const { container } = render(<InputField label="Name" name="name" />);
		expect(container.querySelector('.text-red-600')).not.toBeInTheDocument();
	});

	it('calls onChange when user types', async () => {
		const handleChange = vi.fn();
		render(<InputField name="name" onChange={handleChange} />);
		const input = screen.getByRole('textbox');

		await userEvent.type(input, 'John Doe');
		expect(handleChange).toHaveBeenCalled();
	});

	it('calls onBlur when input loses focus', () => {
		const handleBlur = vi.fn();
		render(<InputField name="name" onBlur={handleBlur} />);
		const input = screen.getByRole('textbox');

		fireEvent.blur(input);
		expect(handleBlur).toHaveBeenCalled();
	});

	it('accepts autoComplete attribute', () => {
		render(<InputField name="name" autoComplete="name" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;
		expect(input.autocomplete).toBe('name');
	});

	it('renders with correct name attribute', () => {
		render(<InputField name="firstName" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;
		expect(input.name).toBe('firstName');
	});

	it('renders with custom id when provided', () => {
		render(<InputField name="name" id="custom-name-id" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;
		expect(input.id).toBe('custom-name-id');
	});

	it('uses name as id when id is not provided', () => {
		render(<InputField name="name" />);
		const input = screen.getByRole('textbox') as HTMLInputElement;
		expect(input.id).toBe('name');
	});

	it('renders all prop combinations together', () => {
		const handleChange = vi.fn();
		const handleBlur = vi.fn();

		render(
			<InputField
				label="Name"
				name="name"
				type="text"
				placeholder="Enter your name"
				required={true}
				defaultValue="John Doe"
				error="Invalid name"
				onChange={handleChange}
				onBlur={handleBlur}
				autoComplete="name"
			/>
		);

		expect(screen.getByText('Name')).toBeInTheDocument();
		expect(screen.getByText('*')).toBeInTheDocument();
		expect(screen.getByText('Invalid name')).toBeInTheDocument();

		const input = screen.getByDisplayValue('John Doe') as HTMLInputElement;
		expect(input.type).toBe('text');
		expect(input.required).toBe(true);
		expect(input.autocomplete).toBe('name');
	});
});
