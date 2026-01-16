import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Logo from './Logo';

describe('Logo Component', () => {
    it('renders logo link with correct href', () => {
        render(<Logo />);
        const link = screen.getByRole('link');
        expect(link).toHaveAttribute('href', '/account');
    });

    it('renders first character of app name in icon', () => {
        render(<Logo />);
        expect(screen.getByText('H')).toBeInTheDocument();
    });

    it('renders full app name on medium screens and up', () => {
        render(<Logo />);
        expect(screen.getByText('Header.appName')).toBeInTheDocument();
    });

	it('app name span is hidden on small screens', () => {
		const { container } = render(<Logo />);
		const appNameSpan = container.querySelector('span.hidden.sm\\:inline');

        expect(appNameSpan).toBeInTheDocument();
        expect(appNameSpan).toHaveTextContent('Header.appName');
    });
});