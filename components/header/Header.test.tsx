import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Header from './Header';
import { createUser } from '@/__tests__/factories/userFactory';
import { UserProvider } from '@/components/providers/UserProvider';

const mockUser = createUser();

describe('Header Component', () => {
	it('renders mobile menu button on small screens', () => {
			render(
				<UserProvider user={mockUser}>
					<Header />
				</UserProvider>
			);
		const menuButton = screen.getByLabelText(/menuToggle/i);
		expect(menuButton).toBeInTheDocument();
	});
});
