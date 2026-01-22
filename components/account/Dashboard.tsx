'use client';

import { useTranslations } from 'next-intl';
import Card from './Card';
import PageHeader from './PageHeader';

export default function AccountDashboard() {
	const t = useTranslations();

	return (
		<div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans text-zinc-900 dark:bg-black dark:text-white">
			<div className="w-full max-w-2xl rounded-2xl border border-zinc-200 bg-white p-8 shadow-lg shadow-zinc-200/60 dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-none">
				<PageHeader
					title={t('AccountDashboard.title')}
					description={t('AccountDashboard.description')}
				/>

				<div className="mt-6 grid grid-cols-3 gap-4">
					<Card
						title={t('AccountDashboard.Card.1.title')}
						description={t('AccountDashboard.Card.1.description')}
						href="/edit-profile"/>

					<Card
						title={t('AccountDashboard.Card.2.title')}
						description={t('AccountDashboard.Card.2.description')}
						href="/settings"/>

					<Card
						title={t('AccountDashboard.Card.3.title')}
						description={t('AccountDashboard.Card.3.description')}
						href="/security"/>
				</div>
			</div>
		</div>
	);
}
