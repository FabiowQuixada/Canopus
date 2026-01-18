'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';

export default function Logo() {
	const t = useTranslations();

	return (
		<Link
			href="/account"
			className="flex items-center space-x-2 text-xl font-bold tracking-tight text-zinc-900 dark:text-white"
		>
			<div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white font-semibold">
				{t('Header.appName').charAt(0)}
			</div>
			<span className="hidden sm:inline">
				{t('Header.appName')}
			</span>
		</Link>
	);
}
