import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ProfileSection from './ProfileSection';

describe('ProfileSection Component', () => {
	it('renders as section element', () => {
		const { container } = render(
			<ProfileSection title="Test Section">
				<p>Content</p>
			</ProfileSection>
		);
		const section = container.querySelector('section');
		expect(section).toBeInTheDocument();
	});

	it('renders title when provided', () => {
		render(
			<ProfileSection title="Personal Information">
				<p>Content</p>
			</ProfileSection>
		);
		expect(screen.getByText('Personal Information')).toBeInTheDocument();
	});

	it('renders title as h2 element', () => {
		render(
			<ProfileSection title="Section Title">
				<p>Content</p>
			</ProfileSection>
		);
		const heading = screen.getByRole('heading', { level: 2 });
		expect(heading).toHaveTextContent('Section Title');
	});

	it('renders without title when not provided', () => {
		render(
			<ProfileSection>
				<p>Content only</p>
			</ProfileSection>
		);
		const headings = screen.queryAllByRole('heading');
		expect(headings).toHaveLength(0);
	});

	it('renders children content', () => {
		render(
			<ProfileSection title="Section">
				<p>Child element 1</p>
				<p>Child element 2</p>
			</ProfileSection>
		);
		expect(screen.getByText('Child element 1')).toBeInTheDocument();
		expect(screen.getByText('Child element 2')).toBeInTheDocument();
	});

	it('maintains proper HTML structure', () => {
		const { container } = render(
			<ProfileSection title="Test">
				<p>Paragraph</p>
			</ProfileSection>
		);
		const section = container.querySelector('section');
		const heading = section?.querySelector('h2');
		const contentDiv = section?.querySelector('div');

		expect(heading).toBeInTheDocument();
		expect(contentDiv).toBeInTheDocument();
		expect(contentDiv?.querySelector('p')).toBeInTheDocument();
	});

	it('renders content wrapper div', () => {
		const { container } = render(
			<ProfileSection title="Test">
				<p>Content</p>
			</ProfileSection>
		);
		const contentDiv = container.querySelector('section > div');
		expect(contentDiv).toBeInTheDocument();
		expect(contentDiv?.textContent).toContain('Content');
	});
});
