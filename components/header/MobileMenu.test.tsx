import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import MobileMenu from './MobileMenu';
import { createUser } from '@/__tests__/factories/userFactory';
import { getMenuForUser } from '@/lib/menu-utils';

const mockUser = createUser();
const menuSections = getMenuForUser(mockUser);

describe('MobileMenu Component', () => {
	it('renders menu items from getMenuForUser', () => {
		const onClose = vi.fn();
		render(<MobileMenu menuSections={menuSections} onClose={onClose} />);
		
		expect(screen.getByText('Header.Menu.profile')).toBeInTheDocument();
		expect(screen.getByText('Header.Menu.punches')).toBeInTheDocument();
		expect(screen.getByText('Header.Menu.kanban')).toBeInTheDocument();
	});

	it('renders separators between sections', () => {
		const onClose = vi.fn();
		const { container } = render(<MobileMenu menuSections={menuSections} onClose={onClose} />);
		
		const separators = container.querySelectorAll('.border-t');

        expect(separators.length).toBe(3);
	});

	it('calls onClose when a menu item is clicked', () => {
		const onClose = vi.fn();
		render(<MobileMenu menuSections={menuSections} onClose={onClose} />);
		
		const menuItem = screen.getByText('Header.Menu.profile');
		fireEvent.click(menuItem);
		
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it('renders menu items as links with correct hrefs', () => {
		const onClose = vi.fn();
		render(<MobileMenu menuSections={menuSections} onClose={onClose} />);
		
		const link = screen.getByText('Header.Menu.profile').closest('a');
		expect(link).toHaveAttribute('href', '/account/profile');
	});
});
