import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TextAreaField from './TextAreaField';

describe('TextAreaField Component', () => {
	it('renders with label', () => {
		render(<TextAreaField label="Custom Label" name="comments" />);
		expect(screen.getByText('Custom Label')).toBeInTheDocument();
	});

	it('renders required asterisk when required is true', () => {
		render(<TextAreaField label="Custom Label" name="description" required />);
		expect(screen.getByText('*')).toBeInTheDocument();
		expect(screen.getByText('*')).toHaveClass('text-red-600');
	});

	it('does not render asterisk when required is false', () => {
		render(<TextAreaField label="Custom Label" name="notes" required={false} />);
		expect(screen.queryByText('*')).not.toBeInTheDocument();
	});

	it('renders textarea element', () => {
		render(<TextAreaField name="comments" />);
		const textarea = screen.getByRole('textbox') as HTMLTextAreaElement;
		expect(textarea.tagName).toBe('TEXTAREA');
	});

	it('sets default rows to 3', () => {
		render(<TextAreaField name="comments" />);
		const textarea = screen.getByRole('textbox') as HTMLTextAreaElement;
		expect(textarea.rows).toBe(3);
	});

	it('respects custom rows prop', () => {
		render(<TextAreaField name="comments" rows={5} />);
		const textarea = screen.getByRole('textbox') as HTMLTextAreaElement;
		expect(textarea.rows).toBe(5);
	});

	it('applies resize-none class to prevent resizing', () => {
		render(<TextAreaField name="comments" />);
		const textarea = screen.getByRole('textbox');
		expect(textarea).toHaveClass('resize-none');
	});

	it('sets default value when provided', () => {
		render(<TextAreaField name="comments" defaultValue="Initial text" />);
		const textarea = screen.getByDisplayValue('Initial text') as HTMLTextAreaElement;
		expect(textarea.value).toBe('Initial text');
	});

	it('renders error message when error is provided', () => {
		render(<TextAreaField label="Custom Label" name="description" error="Error message" />);
		expect(screen.getByText('Error message')).toBeInTheDocument();
		expect(screen.getByText('Error message')).toHaveClass('text-red-600');
	});

	it('does not render error message when error is undefined', () => {
		const { container } = render(<TextAreaField label="Custom Label" name="description" />);
		expect(container.querySelector('.text-red-600')).not.toBeInTheDocument();
	});

	it('accepts user input', async () => {
		const user = userEvent.setup();
		render(<TextAreaField name="comments" />);
		const textarea = screen.getByRole('textbox') as HTMLTextAreaElement;

		await user.type(textarea, 'User typed text');
		expect(textarea.value).toBe('User typed text');
	});

	it('uses provided id', () => {
		render(<TextAreaField name="comments" id="custom-textarea-id" />);
		const textarea = screen.getByRole('textbox') as HTMLTextAreaElement;
		expect(textarea.id).toBe('custom-textarea-id');
	});

	it('uses name as id when id is not provided', () => {
		render(<TextAreaField name="comments" />);
		const textarea = screen.getByRole('textbox') as HTMLTextAreaElement;
		expect(textarea.id).toBe('comments');
	});

	it('renders with name attribute', () => {
		render(<TextAreaField name="description" />);
		const textarea = screen.getByRole('textbox') as HTMLTextAreaElement;
		expect(textarea.name).toBe('description');
	});
});
