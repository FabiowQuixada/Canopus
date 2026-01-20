import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import FieldLabel from './FieldLabel';

describe('FieldLabel Component', () => {
	it('renders label text when provided', () => {
		render(<FieldLabel label="Your Name" />);
		expect(screen.getByText('Your Name')).toBeInTheDocument();
	});

	it('does not render when label is undefined', () => {
		const { container } = render(<FieldLabel />);
		const span = container.querySelector('span');
		expect(span?.textContent).toBe('');
	});

	it('does not render required asterisk when required is false or undefined', () => {
		render(<FieldLabel label="Name" required={false} />);
		expect(screen.queryByText('*')).not.toBeInTheDocument();
	});

	it('renders red required asterisk when required is true', () => {
		render(<FieldLabel label="Your Name" required={true} />);
		const asterisk = screen.getByText('*');
		expect(asterisk).toBeInTheDocument();
		expect(asterisk).toHaveClass('text-red-600');
	});

	it('renders empty label with asterisk when only required is true', () => {
		render(<FieldLabel required={true} />);
		const asterisk = screen.getByText('*');
		expect(asterisk).toHaveClass('text-red-600');
	});
});
