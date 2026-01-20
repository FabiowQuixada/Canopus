import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import FieldWrapper from './FieldWrapper';

describe('FieldWrapper Component', () => {
	it('renders children correctly', () => {
		render(
			<FieldWrapper>
				<span>Test Content</span>
			</FieldWrapper>
		);
		expect(screen.getByText('Test Content')).toBeInTheDocument();
	});

	it('renders as a label element', () => {
		const { container } = render(
			<FieldWrapper>
				<input type="text" />
			</FieldWrapper>
		);
		const label = container.querySelector('label');
		expect(label).toBeInTheDocument();
	});

	it('renders multiple children', () => {
		render(
			<FieldWrapper>
				<span>First</span>
				<input type="text" />
				<span>Second</span>
			</FieldWrapper>
		);
		expect(screen.getByText('First')).toBeInTheDocument();
		expect(screen.getByText('Second')).toBeInTheDocument();
		expect(screen.getByDisplayValue('')).toBeInTheDocument();
	});

	it('renders with fragment children', () => {
		render(
			<FieldWrapper>
				<>
					<span>Fragment child 1</span>
					<span>Fragment child 2</span>
				</>
			</FieldWrapper>
		);
		expect(screen.getByText('Fragment child 1')).toBeInTheDocument();
		expect(screen.getByText('Fragment child 2')).toBeInTheDocument();
	});
});
