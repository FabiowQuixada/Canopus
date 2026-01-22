import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import PageHeader from './PageHeader';

describe('PageHeader Component', () => {
	it('renders title text', () => {
		render(<PageHeader title="My Profile" description="Manage your account" />);
		expect(screen.getByText('My Profile')).toBeInTheDocument();
	});

	it('renders description text', () => {
		render(<PageHeader title="Dashboard" description="Welcome back" />);
		expect(screen.getByText('Welcome back')).toBeInTheDocument();
	});

	it('renders title as h1 element', () => {
		render(<PageHeader title="Settings" description="Configure your preferences" />);
		const heading = screen.getByRole('heading', { level: 1 });
		expect(heading).toHaveTextContent('Settings');
	});

	it('renders description as paragraph element', () => {
		render(<PageHeader title="Test" description="Paragraph text" />);
		const paragraph = screen.getByText('Paragraph text');
		expect(paragraph.tagName).toBe('P');
	});
});
