import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import DesktopMenu from './DesktopMenu';
import { createUser } from '@/__tests__/factories/userFactory';
import { getMenuForUser } from '@/lib/menu-utils';

const mockUser = createUser();
const menuSections = getMenuForUser(mockUser);

describe('DesktopMenu Component', () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it('renders user name', () => {
		render(<DesktopMenu user={mockUser} menuSections={menuSections} />);

		expect(screen.getByText(mockUser.name.value)).toBeInTheDocument();
	});

	it('renders user avatar', () => {
		render(<DesktopMenu user={mockUser} menuSections={menuSections} />);

		expect(screen.getByText(mockUser.initials.value)).toBeInTheDocument();
	});

	it('does not show dropdown menu initially', () => {
		render(<DesktopMenu user={mockUser} menuSections={menuSections} />);

		expect(screen.queryByText('Header.Menu.profile')).not.toBeInTheDocument();
	});

	it('shows dropdown menu when button is clicked', () => {
		render(<DesktopMenu user={mockUser} menuSections={menuSections} />);

		const button = screen.getByText(mockUser.name.value).closest('button');
		fireEvent.click(button!);

		expect(screen.getByText('Header.Menu.profile')).toBeInTheDocument();
		expect(screen.getByText('Header.Menu.punches')).toBeInTheDocument();
		expect(screen.getByText('Header.Menu.kanban')).toBeInTheDocument();
	});

	it('displays user email in dropdown', () => {
		render(<DesktopMenu user={mockUser} menuSections={menuSections} />);

		const button = screen.getByText(mockUser.name.value).closest('button');
		fireEvent.click(button!);

		expect(screen.getByText(mockUser.email.value)).toBeInTheDocument();
	});

	it('closes dropdown when clicking outside', async () => {
		render(<DesktopMenu user={mockUser} menuSections={menuSections} />);

		// Open menu
		const button = screen.getByText(mockUser.name.value).closest('button');
		fireEvent.click(button!);

		expect(screen.getByText('Header.Menu.profile')).toBeInTheDocument();

		// Click outside
		fireEvent.mouseDown(document.body);

		// Menu should close
		await waitFor(() => {
			expect(screen.queryByText(mockUser.email)).not.toBeInTheDocument();
		});
	});

	it('renders menu items as links with correct hrefs', () => {
		render(<DesktopMenu user={mockUser} menuSections={menuSections} />);

		const button = screen.getByText(mockUser.name.value).closest('button');
		fireEvent.click(button!);

		const link = screen.getByText('Header.Menu.profile').closest('a');
		expect(link).toHaveAttribute('href', '/account/profile');
	});

	it('renders separators between menu sections', () => {
		const { container } = render(<DesktopMenu user={mockUser} menuSections={menuSections} />);

		const button = screen.getByText(mockUser.name.value).closest('button');
		fireEvent.click(button!);

		const separators = container.querySelectorAll('.border-t');
		expect(separators.length).toBeGreaterThanOrEqual(1);
	});

	it('toggles chevron rotation when menu opens/closes', () => {
		const { container } = render(<DesktopMenu user={mockUser} menuSections={menuSections} />);

		const button = screen.getByText(mockUser.name.value).closest('button');
		const chevron = container.querySelector('svg:last-of-type');

		expect(chevron).not.toHaveClass('rotate-180');

		fireEvent.click(button!);
		expect(chevron).toHaveClass('rotate-180');

		fireEvent.click(button!);
		expect(chevron).not.toHaveClass('rotate-180');
	});
});
