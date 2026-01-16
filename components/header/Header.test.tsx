import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Header from './Header';
import { createUser } from '@/__tests__/factories/userFactory';

const mockUser = createUser();

describe('Header Component', () => {
	it('renders mobile menu button on small screens', () => {
		render(<Header user={mockUser} />);
		const menuButton = screen.getByLabelText(/menuToggle/i);
		expect(menuButton).toBeInTheDocument();
	});
});
