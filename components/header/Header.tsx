'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import Logo from './Logo';
import DesktopMenu from './DesktopMenu';
import MobileMenu from './MobileMenu';
import type { UserDTO } from '@/types/user';
import { getMenuForUser } from '@/lib/menu-utils';

interface HeaderProps {
	user: UserDTO;
}

export default function Header({ user }: HeaderProps) {
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
	const t = useTranslations();
	const menuSections = getMenuForUser(user, t);

	return (
		<header className="sticky top-0 z-50 border-b border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
			<div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
				<Logo />

				{/* Desktop Navigation */}
				<div className="hidden md:block">
					<DesktopMenu user={user} menuSections={menuSections} />
				</div>

				{/* Mobile Menu Button */}
				<button
					className="inline-flex items-center justify-center rounded-md p-2 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white md:hidden"
					onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
					aria-label={t('Header.menuToggle')}
				>
					<svg
						className="h-6 w-6"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M4 6h16M4 12h16M4 18h16"
						/>
					</svg>
				</button>
			</div>

			{/* Mobile Navigation */}
			{isMobileMenuOpen &&
				<MobileMenu	menuSections={menuSections}	onClose={() => setIsMobileMenuOpen(false)} />
			}
		</header>
	);
}
