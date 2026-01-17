import { render, screen } from '@testing-library/react';
import Card from './Card';

describe('Card Component', () => {
    it('renders the card with title and description', () => {
        render(
            <Card
                title="Edit Profile"
                description="Update your personal information"
                href="/account/profile"
            />
        );

        expect(screen.getByText('Edit Profile')).toBeInTheDocument();
        expect(screen.getByText('Update your personal information')).toBeInTheDocument();
    });

    it('renders a link with correct href', () => {
        render(
          <Card
              title="Settings"
              description="Manage your preferences"
              href="/account/settings"
          />
        );

		const link = screen.getByRole('link', { name: /Settings/i });
		expect(link).toHaveAttribute('href', '/account/settings');
	});
});
