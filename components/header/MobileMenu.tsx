'use client';

import Link from 'next/link';
import { MenuItem } from '@/lib/menu-utils';
import SignoutButton from '../form/buttons/SignoutButton';

interface MobileMenuProps {
	menuSections: MenuItem[][];
	onClose: () => void;
}

export default function MobileMenu({ menuSections, onClose }: MobileMenuProps) {
	return (
		<div className="border-t border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900 md:hidden">
			<nav className="flex flex-col space-y-2">
				{menuSections.map((section, sectionIndex) =>
					<div key={sectionIndex}>
						{section.map((link) =>
							<Link
								key={link.href}
								href={link.href}
								onClick={onClose}
								className="block rounded-md px-3 py-2 text-base font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
							>
								{link.label}
							</Link>
						)}
						{sectionIndex < menuSections.length - 1 &&
							<div className="my-2 border-t border-zinc-200 dark:border-zinc-700" />
						}
					</div>
				)}
				<div className="my-1 border-t border-zinc-200 dark:border-zinc-700" />
				{/* TODO: Style doesn't match other items' */}
				<SignoutButton />
			</nav>
		</div>
	);
}
