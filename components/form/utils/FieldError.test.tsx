import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import FieldError from './FieldError';

describe('FieldError Component', () => {
	it('renders error message when error is provided', () => {
		render(<FieldError error="Invalid name" />);
		expect(screen.getByText('Invalid name')).toBeInTheDocument();
	});

	it('does not render when error is undefined', () => {
		const { container } = render(<FieldError error={undefined} />);
		expect(container.querySelector('.text-red-600')).not.toBeInTheDocument();
	});

	it('does not render when error is empty string', () => {
		const { container } = render(<FieldError error="" />);
		expect(container.querySelector('.text-red-600')).not.toBeInTheDocument();
	});

	it('renders error message with correct styling', () => {
		render(<FieldError error="Field is required" />);
		const errorMessage = screen.getByText('Field is required');
		expect(errorMessage).toHaveClass('text-sm', 'text-red-600');
	});

	it('renders multiple error messages when passed', () => {
		const { rerender } = render(<FieldError error="First error" />);
		expect(screen.getByText('First error')).toBeInTheDocument();

		rerender(<FieldError error="Second error" />);
		expect(screen.getByText('Second error')).toBeInTheDocument();
		expect(screen.queryByText('First error')).not.toBeInTheDocument();
	});
});
